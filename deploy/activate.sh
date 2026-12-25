#!/usr/bin/env bash
# Runs on the VPS as deploy-wakeleap (no root): activate.sh <site> <port> <release>
# Tests the uploaded release on a spare port, switches to it, and goes back to the
# previous release if the live check fails. Old releases are kept.
set -euo pipefail

SITE=$1 PORT=$2 RELEASE=$3
ROOT=/var/www/deploys/$SITE
NEW=$ROOT/releases/$RELEASE
ENV_FILE=$ROOT/shared/env
SERVICE=site-$SITE
TEST_PORT=$((PORT + 100))
XDG_RUNTIME_DIR=/run/user/$(id -u)
export XDG_RUNTIME_DIR

check() { node --env-file="$ENV_FILE" "$NEW/deploy/check.mjs" "http://127.0.0.1:$1"; }
port_in_use() { [ -n "$(ss -ltnH "sport = :$1")" ]; }
point_to() { ln -sfn "$1" "$ROOT/current"; }

echo "Testing the new release on port $TEST_PORT"
if port_in_use "$TEST_PORT"; then
  echo "Port $TEST_PORT is already in use" >&2
  exit 1
fi
# Listen on 0.0.0.0 like the live service: with 127.0.0.1, Next.js treats its own
# rewrites as another website and they fail. The firewall keeps these ports private.
(cd "$NEW" && NODE_ENV=production PORT=$TEST_PORT HOSTNAME=0.0.0.0 exec node --env-file="$ENV_FILE" server.js) &
TEST_PID=$!
trap 'kill "$TEST_PID" 2>/dev/null || true' EXIT
check "$TEST_PORT"
kill "$TEST_PID"
wait "$TEST_PID" 2>/dev/null || true
trap - EXIT

if ! systemctl --user --quiet is-active "$SERVICE" && port_in_use "$PORT"; then
  echo "The release is uploaded and works, but it is NOT live: another process still uses port $PORT." >&2
  echo "Do the one-time switch from the old PM2 process, then run this workflow again." >&2
  exit 1
fi

PREVIOUS=$(readlink "$ROOT/current" || true)
point_to "$NEW"
systemctl --user daemon-reload
systemctl --user --quiet enable "$SERVICE"
systemctl --user restart "$SERVICE"

if ! check "$PORT"; then
  journalctl --user -u "$SERVICE" -n 30 --no-pager || true
  if [ -n "$PREVIOUS" ] && [ "$PREVIOUS" != "$NEW" ] && [ -d "$PREVIOUS" ]; then
    echo "Going back to the previous release" >&2
    point_to "$PREVIOUS"
    systemctl --user restart "$SERVICE"
  fi
  exit 1
fi
echo "Live: release $RELEASE"
