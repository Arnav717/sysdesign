#!/usr/bin/env bash
# Build the site and push it to the devdoq server.
# Usage: ./scripts/deploy.sh            (site only)
#        ./scripts/deploy.sh --server   (site + view-counter service)
set -euo pipefail
cd "$(dirname "$0")/.."

HOST="${DEPLOY_HOST:-devdoq}"

pnpm build
rsync -az --delete dist/ "$HOST:/var/www/sysdesign/"

if [[ "${1:-}" == "--server" ]]; then
  ssh "$HOST" 'mkdir -p /opt/sysdesign'
  rsync -az server/views.py "$HOST:/opt/sysdesign/views.py"
  rsync -az deploy/sysdesign-views.service "$HOST:/etc/systemd/system/sysdesign-views.service"
  ssh "$HOST" 'chmod 644 /opt/sysdesign/views.py && systemctl daemon-reload && systemctl enable --now sysdesign-views && systemctl restart sysdesign-views'
fi

echo "Deployed to $HOST"
