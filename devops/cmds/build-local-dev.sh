#! /bin/bash

set -e

CMDS_DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" >/dev/null 2>&1 && pwd )"
source "$CMDS_DIR/lib/config.sh"

VERSION=$1
if [ -z "$VERSION" ]; then
  echo "Please provide a version number"
  exit 1
fi

DEPTH=$2
if [ -z "$DEPTH" ]; then
  DEPTH=ALL
fi

cork-kube build exec \
  --project $PROJECT_NAME \
  --version $VERSION \
  --override-tag local-dev \
  --depth $DEPTH \
  --no-cache-from