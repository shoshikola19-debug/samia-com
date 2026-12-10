#!/bin/bash
# Push the SAMIA.COM standalone app to GitHub.
# Prerequisite: the repo shoshikola19-debug/samia-com must already exist
# (create it on github.com — the API token cannot create repositories).
# Usage: ./push_to_github.sh
# Uses the registered GitHub connector helper; never paste a token here.
set -e
cd "$(dirname "$0")"
GH="python3 $HOME/workspace/custom-connectors/custom.github/bin/github.py"
REPO="shoshikola19-debug/samia-com"

echo "Checking repo $REPO exists..."
$GH GET "/repos/$REPO" > /tmp/samia-repo-check.json || true
if grep -q '"message": "Not Found"' /tmp/samia-repo-check.json; then
  echo "ERROR: repo $REPO does not exist yet. Create it on github.com first (public, no README), then re-run this script."
  exit 1
fi

FILES="package.json package-lock.json db.js server.js render.yaml README.md .gitignore push_to_github.sh test/smoke.js public/index.html public/styles.css public/app.js public/samia-banner.png public/earth-lights.webp"

for f in $FILES; do
  if [ ! -f "$f" ]; then echo "SKIP missing file: $f"; continue; fi
  content=$(base64 -w0 "$f")
  # Fetch current blob sha if the file already exists (needed for updates).
  sha=$($GH GET "/repos/$REPO/contents/$f" 2>/dev/null | python3 -c "import json,sys; d=json.load(sys.stdin); print(d.get('sha',''))" 2>/dev/null || echo "")
  if [ -n "$sha" ]; then
    payload=$(python3 -c "import json,sys; print(json.dumps({'message': 'Update $f', 'content': sys.argv[1], 'branch': 'main', 'sha': sys.argv[2]}))" "$content" "$sha")
  else
    payload=$(python3 -c "import json,sys; print(json.dumps({'message': 'Add $f', 'content': sys.argv[1], 'branch': 'main'}))" "$content")
  fi
  echo "Pushing $f ..."
  $GH PUT "/repos/$REPO/contents/$f" --data-json "$payload" > /tmp/samia-push-out.json
  python3 -c "import json; d=json.load(open('/tmp/samia-push-out.json')); print('  commit:', d.get('commit',{}).get('sha','?')[:12])"
done
echo "Done. Repo: https://github.com/$REPO"
