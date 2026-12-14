#! /bin/bash

###
# helpers for working with the local dev docker compose project
# usage: source "$CMDS_DIR/lib/local-dev.sh"
###

source "$( cd "$( dirname "${BASH_SOURCE[0]}" )" >/dev/null 2>&1 && pwd )/config.sh"

LOCAL_DEV_COMPOSE_FILE="$LOCAL_DEV_DIR/compose.yaml"

# Exits with instructions if the given local dev service is not running.
# usage: require_local_dev_service [service]   (default: app)
require_local_dev_service() {
  local service="${1:-app}"
  if [[ -z "$(docker compose -f "$LOCAL_DEV_COMPOSE_FILE" ps --status running -q "$service")" ]]; then
    echo "The local dev $service container is not running. Start it with:"
    echo "  cd $LOCAL_DEV_DIR && docker compose up -d"
    exit 1
  fi
}

# Runs a command in a running local dev service, without a tty when called from a script or pipe.
# usage: local_dev_exec <service> <command> [args...]
local_dev_exec() {
  local service="$1"
  shift

  local tty_flag=""
  if [[ ! -t 0 ]]; then
    tty_flag="-T"
  fi

  docker compose -f "$LOCAL_DEV_COMPOSE_FILE" exec $tty_flag "$service" "$@"
}

# Points the app container's node_modules/@ucd-lib/cork-theme at the local package (/services), so extensions that depend on
# cork-theme use the local copy, not the published one npm installs for them. npm replaces the link when it installs, so run this after it.
# usage: link_local_cork_theme
link_local_cork_theme() {
  local_dev_exec app sh -c 'mkdir -p /services/node_modules/@ucd-lib && rm -rf /services/node_modules/@ucd-lib/cork-theme && ln -s /services /services/node_modules/@ucd-lib/cork-theme'
}

# The local dev compose override, written by link-extension.sh to mount sibling extension checkouts. Gitignored.
LOCAL_DEV_OVERRIDE_FILE="$LOCAL_DEV_DIR/compose.override.yaml"

# Prints the extensions in services/package-tools/extensions.json, one per line, separated by spaces: slug, package name, repo folder,
# the package's folder in the repo ("." for the root), and the package's folders to keep from the installed version, comma-separated
# ("-" for none).
# usage: list_extensions
list_extensions() {
  local_dev_exec app node -e '
    const list = JSON.parse(require("fs").readFileSync("/services/package-tools/extensions.json", "utf8"));
    list.forEach(ext => console.log([ext.slug, ext.name, ext.repo || ext.slug, ext.dir || ".", (ext.keep || []).join(",") || "-"].join(" ")));
  '
}
