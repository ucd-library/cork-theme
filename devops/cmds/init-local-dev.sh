#! /bin/bash

###
# First-time setup for local development: builds the local dev image, gets the bucket key, creates the compose .env, starts the
# containers, and builds the client bundle once. Safe to run again: it skips the key and .env if they exist.
# Needs Docker, cork-kube, and gcloud signed in with access to the digital-ucdavis-edu project.
# If the image changed, starting the containers recreates the app container, which stops any start-app.sh or watch-client.sh
# running in it: start them again afterwards.
#
# usage: ./devops/cmds/init-local-dev.sh [version] [depth]
#   version: the cork-build-registry version to build the image from. Default: main
#   depth:   passed to build-local-dev.sh. Default: ALL
###

set -e

CMDS_DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" >/dev/null 2>&1 && pwd )"
source "$CMDS_DIR/lib/local-dev.sh"

VERSION="${1:-main}"
DEPTH="${2:-ALL}"

cd "$CMDS_DIR"

echo "Building the local dev image from $VERSION..."
./build-local-dev.sh "$VERSION" "$DEPTH"

if [[ -f "$ROOT_DIR/secrets/gc-key.json" ]]; then
  echo "The bucket key is already in secrets/gc-key.json."
else
  echo "Getting the bucket key, for package-tools bundles upload and download..."
  ./get-gc-key.sh
fi

if [[ -f "$LOCAL_DEV_DIR/.env" ]]; then
  echo "The local dev .env already exists."
else
  echo "Creating an empty .env in $LOCAL_DEV_DIR..."
  touch "$LOCAL_DEV_DIR/.env"
fi

echo "Starting the containers..."
(cd "$LOCAL_DEV_DIR" && docker compose up -d)

echo "Building the client bundle..."
local_dev_exec app npm run client-build-dev

echo
echo "Done. Next, in their own terminals:"
echo "  ./devops/cmds/start-app.sh     # the docs site, at http://localhost:${APP_HOST_PORT:-3000}"
echo "  ./devops/cmds/watch-client.sh  # rebuilds the client bundle as you edit"
echo
echo "Optional, for maintainers:"
echo "  ./devops/cmds/link-extension.sh --all                         # use local checkouts of the extensions"
echo "  ./devops/cmds/run-package-tool.sh styles patterns            # render campus's patterns to upstream/rendered"
echo "  ./devops/cmds/run-package-tool.sh bundles download --all     # the prebuilt bundles the site serves at /bundle"
