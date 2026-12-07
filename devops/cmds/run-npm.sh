#! /bin/bash

###
# run an npm command in the local dev app container, e.g. npm install, which must run there because
# the container keeps its own node_modules volume. Afterwards, node_modules/@ucd-lib/cork-theme is pointed at the
# local package again (see link_local_cork_theme in lib/local-dev.sh), since npm replaces it
# usage: ./devops/cmds/run-npm.sh [npm command] [options]
#   e.g. ./devops/cmds/run-npm.sh install
#        ./devops/cmds/run-npm.sh install slide-element
###

set -e

CMDS_DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" >/dev/null 2>&1 && pwd )"
source "$CMDS_DIR/lib/local-dev.sh"

require_local_dev_service app
status=0
local_dev_exec app npm "$@" || status=$?
link_local_cork_theme
exit $status
