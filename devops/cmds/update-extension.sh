#! /bin/bash

###
# Update extensions to their latest release, and regenerate the docs, so the docs site documents the new versions.
# Installs each one as a dev dependency in the local dev app container, runs docs run-all, and shows what changed in docs/.
# Warns if a new version is outside the range cork-theme declares for it in peerDependencies (services/package.json).
# Review the changes, then commit and deploy.
#
# usage: ./devops/cmds/update-extension.sh <slug> [slug...]   e.g. cork-app-utils
#        ./devops/cmds/update-extension.sh --all              every extension in services/package-tools/extensions.json
###

set -e

CMDS_DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" >/dev/null 2>&1 && pwd )"
source "$CMDS_DIR/lib/local-dev.sh"

if [[ $# -eq 0 ]]; then
  sed -n '3,11p' "$0" | sed 's/^# \{0,1\}//'
  exit 1
fi

require_local_dev_service app
EXTENSIONS="$(list_extensions)"

if [[ "$1" == "--all" ]]; then
  SLUGS="$(echo "$EXTENSIONS" | awk '{print $1}')"
else
  SLUGS="$*"
fi

NAMES=""
for slug in $SLUGS; do
  name="$(echo "$EXTENSIONS" | awk -v slug="$slug" '$1 == slug {print $2}')"
  if [[ -z "$name" ]]; then
    echo "Unknown extension: $slug. Listed in services/package-tools/extensions.json:"
    echo "$EXTENSIONS" | awk '{print "  " $1}'
    exit 1
  fi
  # a linked checkout is mounted over the installed version, which would hide the update
  if [[ -f "$LOCAL_DEV_OVERRIDE_FILE" ]] && grep -q ":/services/node_modules/$name$" "$LOCAL_DEV_OVERRIDE_FILE"; then
    echo "$slug is linked to a local checkout. Run ./devops/cmds/link-extension.sh --unlink first."
    exit 1
  fi
  NAMES+=" $name@latest"
done

"$CMDS_DIR/run-npm.sh" install --save-dev $NAMES

# Versions installed now, and cork-theme's declared range for each, if any
for slug in $SLUGS; do
  name="$(echo "$EXTENSIONS" | awk -v slug="$slug" '$1 == slug {print $2}')"
  local_dev_exec app node -e '
    const name = process.argv[1];
    const version = require(`/services/node_modules/${name}/package.json`).version;
    const range = require("/services/package.json").peerDependencies?.[name];
    if ( !range ) {
      console.log(`${name}: ${version} installed. cork-theme declares no peer range for it.`);
      process.exit(0);
    }
    const semver = require("/services/node_modules/semver");
    if ( semver.satisfies(version, range) ) {
      console.log(`${name}: ${version} installed, within the cork-theme peer range ${range}.`);
    } else {
      console.log(`WARNING: ${name} ${version} is outside the cork-theme peer range ${range} (services/package.json peerDependencies).`);
      console.log(`  Test cork-theme with it, then widen the range (e.g. "${range} || ^${semver.major(version)}.0.0") or move it, which is a breaking change for apps on the old version.`);
    }
  ' "$name"
done

"$CMDS_DIR/run-package-tool.sh" docs run-all

echo
echo "Changes in docs/:"
git -C "$ROOT_DIR" status --short -- docs services/package.json services/package-lock.json
