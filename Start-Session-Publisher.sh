#!/bin/sh
set -eu
publisher_dir=$(CDPATH= cd -P "$(dirname "$0")" && pwd)
exec node "$publisher_dir/Start-Session-Publisher.mjs" "$@"
