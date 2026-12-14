#! /bin/bash

###
# Use local checkouts of extensions in the local dev app container, instead of their installed versions, e.g. to see changes to
# cork-app-utils in the docs site as you make them. Each extension is mounted over its folder in node_modules, from a sibling
# folder of cork-theme named after its repo (see services/package-tools/extensions.json). Set CORK_EXTENSIONS_DIR to look elsewhere.
# An extension's entry can also give:
# - dir: the package's folder in its repo, if it isn't the root, e.g. "src" for cork-icon. That folder is mounted.
# - keep: folders of the installed package to keep, rather than the checkout's, e.g. ["iconsets"] for cork-icon's downloaded iconsets.
#
# Writes devops/compose/cork-theme-local-dev/compose.override.yaml (gitignored), then recreates the container, which stops
# any start-app.sh or watch-client.sh running in it: start them again afterwards.
#
# usage: ./devops/cmds/link-extension.sh <slug> [slug...]   link these extensions (replacing any linked before)
#        ./devops/cmds/link-extension.sh --all              link every listed extension that has a local checkout
#        ./devops/cmds/link-extension.sh --unlink           go back to the installed versions
#        ./devops/cmds/link-extension.sh --status           show which extensions are linked
###

set -e

CMDS_DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" >/dev/null 2>&1 && pwd )"
source "$CMDS_DIR/lib/local-dev.sh"

EXTENSIONS_DIR="${CORK_EXTENSIONS_DIR:-$(cd "$ROOT_DIR/.." && pwd)}"

if [[ $# -eq 0 ]]; then
  sed -n '3,19p' "$0" | sed 's/^# \{0,1\}//'
  exit 1
fi

if [[ "$1" == "--status" ]]; then
  if [[ -f "$LOCAL_DEV_OVERRIDE_FILE" ]]; then
    echo "Linked:"
    grep -E '^ +- [^:]+:/services/node_modules/' "$LOCAL_DEV_OVERRIDE_FILE" | sed -E 's/^ +- (.*):\/services\/node_modules\/(.*)$/  \2 <- \1/'
  else
    echo "No extensions are linked."
  fi
  exit 0
fi

# Recreates the app container with the current compose files (compose.yaml, plus the override if there is one),
# then points node_modules/@ucd-lib/cork-theme at the local package again.
recreate_container() {
  (cd "$LOCAL_DEV_DIR" && docker compose up -d)
  require_local_dev_service app
  link_local_cork_theme
  echo
  echo "The app container was recreated. Start the server and watch again:"
  echo "  ./devops/cmds/start-app.sh"
  echo "  ./devops/cmds/watch-client.sh"
}

if [[ "$1" == "--unlink" ]]; then
  if [[ ! -f "$LOCAL_DEV_OVERRIDE_FILE" ]]; then
    echo "No extensions are linked."
    exit 0
  fi
  rm "$LOCAL_DEV_OVERRIDE_FILE"
  echo "Removed $LOCAL_DEV_OVERRIDE_FILE"
  recreate_container
  exit 0
fi

require_local_dev_service app
EXTENSIONS="$(list_extensions)"

if [[ "$1" == "--all" ]]; then
  SLUGS="$(echo "$EXTENSIONS" | awk '{print $1}')"
  SKIP_MISSING=true
else
  SLUGS="$*"
  SKIP_MISSING=false
fi

VOLUMES=""
LINKED=""
for slug in $SLUGS; do
  line="$(echo "$EXTENSIONS" | awk -v slug="$slug" '$1 == slug')"
  if [[ -z "$line" ]]; then
    echo "Unknown extension: $slug. Listed in services/package-tools/extensions.json:"
    echo "$EXTENSIONS" | awk '{print "  " $1}'
    exit 1
  fi
  name="$(echo "$line" | awk '{print $2}')"
  repo="$(echo "$line" | awk '{print $3}')"
  dir="$(echo "$line" | awk '{print $4}')"
  keep="$(echo "$line" | awk '{print $5}')"
  checkout="$EXTENSIONS_DIR/$repo"
  if [[ "$dir" != "." ]]; then
    checkout="$checkout/$dir"
  fi
  if [[ ! -f "$checkout/package.json" ]]; then
    if [[ "$SKIP_MISSING" == true ]]; then
      echo "Skipping $slug: no checkout at $checkout"
      continue
    fi
    echo "No checkout of $slug at $checkout. Clone it there, or set CORK_EXTENSIONS_DIR to the folder that holds it."
    exit 1
  fi
  # the checkout's own node_modules is hidden, so its dependencies come from the container's install
  VOLUMES+="      - $checkout:/services/node_modules/$name"$'\n'
  VOLUMES+="      - /services/node_modules/$name/node_modules"$'\n'
  # folders kept from the installed package, e.g. cork-icon's downloaded iconsets, which the checkout doesn't have
  if [[ "$keep" != "-" ]]; then
    for folder in ${keep//,/ }; do
      VOLUMES+="      - /services/node_modules/$name/$folder"$'\n'
    done
  fi
  LINKED+="  $name <- $checkout"$'\n'
done

if [[ -z "$VOLUMES" ]]; then
  echo "No extensions to link."
  exit 1
fi

cat > "$LOCAL_DEV_OVERRIDE_FILE" <<YAML
# Written by devops/cmds/link-extension.sh: local extension checkouts, mounted over their installed versions.
# Don't edit by hand. Remove with ./devops/cmds/link-extension.sh --unlink
services:
  app:
    volumes:
$VOLUMES
YAML

echo "Linked:"
echo -n "$LINKED"
echo "Wrote $LOCAL_DEV_OVERRIDE_FILE"
recreate_container
