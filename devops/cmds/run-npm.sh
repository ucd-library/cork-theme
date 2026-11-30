#! /bin/bash

###
# run an npm command in the local dev app container, e.g. npm install, which must run there because
# the container keeps its own node_modules volume
# usage: ./devops/cmds/run-npm.sh [npm command] [options]
#   e.g. ./devops/cmds/run-npm.sh install
#        ./devops/cmds/run-npm.sh install slide-element
###

set -e

CMDS_DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" >/dev/null 2>&1 && pwd )"
source "$CMDS_DIR/lib/local-dev.sh"

require_local_dev_service app
local_dev_exec app npm "$@"
