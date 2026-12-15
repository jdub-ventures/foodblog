#!/usr/bin/env bash
# Deploy the static site (Website/site/dist/) to DreamHost with rsync over SSH.
# Run by the project owner only. See Website/README.md, "Publishing to the live site".
#
# Works with macOS's stock bash 3.2 and BSD tools.

set -euo pipefail
# No pathname expansion: nothing here relies on globbing, and it keeps the
# IFS=/ split of the remote path from ever matching files.
set -f

usage() {
  cat <<'EOF'
Usage: scripts/deploy.sh [--help]

Builds, tests and uploads the site to DreamHost. Steps:
  1. Reads DEPLOY_SSH_USER, DEPLOY_SSH_HOST, DEPLOY_REMOTE_PATH (and optional
     DEPLOY_SSH_PORT, DEPLOY_SITE_URL) from .deploy.env in the repo root.
     Copy .deploy.env.example to .deploy.env to start.
  2. Refuses to run unless you are on main, the working tree is clean, and
     main matches origin/main.
  3. In Website/site: npm ci, npm run check, npm run test:all.
  4. Shows an rsync --dry-run --delete of Website/site/dist/ to the server and
     asks you to confirm, then uploads. The server's .well-known/ folder and
     DreamHost's .dh-diag file are never deleted.
  5. Checks with curl that the home page returns 200 over HTTPS and (while
     SITE_INDEXING is not "true") sends X-Robots-Tag: noindex.
Remote path rule: DEPLOY_REMOTE_PATH's last folder must be the site's hostname
  from DEPLOY_SITE_URL, as in ~/breakfastinthemorning.com.
Also refuses if Website/site/public/ has ignored or untracked files, because
  Astro copies public/ into the build.
EOF
}

die() {
  printf 'deploy: %s\n' "$*" >&2
  exit 1
}

step() {
  printf '\n==> %s\n' "$*"
}

case "${1:-}" in
  -h | --help) usage; exit 0 ;;
  '') ;;
  *) usage >&2; exit 2 ;;
esac

# --- Repo root -------------------------------------------------------------
script_dir=$(cd "$(dirname "$0")" && pwd)
root=$(git -C "$script_dir" rev-parse --show-toplevel 2>/dev/null) || die "not inside the Foodblog git repository"
cd "$root"
[ -f scripts/deploy.sh ] && [ -f Website/site/package.json ] || die "$root does not look like the Foodblog repository"

# --- Settings from .deploy.env (parsed, never sourced) ---------------------
[ -f .deploy.env ] || die "missing .deploy.env in $root. Copy .deploy.env.example to .deploy.env and fill it in."

DEPLOY_SSH_USER=''
DEPLOY_SSH_HOST=''
DEPLOY_REMOTE_PATH=''
DEPLOY_SSH_PORT=''
DEPLOY_SITE_URL=''

while IFS= read -r line || [ -n "$line" ]; do
  line=${line%$'\r'}
  case "$line" in '' | '#'*) continue ;; esac
  case "$line" in *=*) ;; *) die ".deploy.env: expected KEY=VALUE, got: $line" ;; esac
  key=${line%%=*}
  value=${line#*=}
  # Strip one pair of matching surrounding quotes.
  case "$value" in
    \"*\") value=${value#\"}; value=${value%\"} ;;
    \'*\') value=${value#\'}; value=${value%\'} ;;
  esac
  case "$key" in
    DEPLOY_SSH_USER) DEPLOY_SSH_USER=$value ;;
    DEPLOY_SSH_HOST) DEPLOY_SSH_HOST=$value ;;
    DEPLOY_REMOTE_PATH) DEPLOY_REMOTE_PATH=$value ;;
    DEPLOY_SSH_PORT) DEPLOY_SSH_PORT=$value ;;
    DEPLOY_SITE_URL) DEPLOY_SITE_URL=$value ;;
    *) die ".deploy.env: unknown key '$key'" ;;
  esac
done < .deploy.env

[ -n "$DEPLOY_SITE_URL" ] || DEPLOY_SITE_URL='https://breakfastinthemorning.com'

re_user='^[A-Za-z0-9_][A-Za-z0-9._-]*$'
re_host='^[A-Za-z0-9][A-Za-z0-9.-]*$'
re_port='^[0-9]+$'
re_url='^https://[A-Za-z0-9][A-Za-z0-9.-]*(:[0-9]+)?/?$'
re_path='^(/|~/)[A-Za-z0-9._/-]+$'

[[ $DEPLOY_SSH_USER =~ $re_user ]] || die ".deploy.env: DEPLOY_SSH_USER is missing or has characters other than letters, digits, . _ -"
[[ $DEPLOY_SSH_HOST =~ $re_host ]] || die ".deploy.env: DEPLOY_SSH_HOST is missing or has characters other than letters, digits, . -"
if [ -n "$DEPLOY_SSH_PORT" ]; then
  [[ $DEPLOY_SSH_PORT =~ $re_port ]] && [ "$DEPLOY_SSH_PORT" -ge 1 ] && [ "$DEPLOY_SSH_PORT" -le 65535 ] \
    || die ".deploy.env: DEPLOY_SSH_PORT must be a number from 1 to 65535"
fi
[[ $DEPLOY_SITE_URL =~ $re_url ]] || die ".deploy.env: DEPLOY_SITE_URL must look like https://example.com"
DEPLOY_SITE_URL=${DEPLOY_SITE_URL%/}

case "$DEPLOY_SSH_USER/$DEPLOY_SSH_HOST" in
  your-dreamhost-user/* | */example.dreamhost.com) die ".deploy.env still has the placeholder values from .deploy.env.example" ;;
esac

# The remote path is the target of rsync --delete, so be strict about it.
# DreamHost puts each site in a folder named after its domain (~/example.com),
# so the last component must be the site's hostname from DEPLOY_SITE_URL.
site_host=${DEPLOY_SITE_URL#https://}
site_host=${site_host%%/*}
site_host=${site_host%%:*}
site_host=$(printf '%s' "$site_host" | tr '[:upper:]' '[:lower:]')
remote=$DEPLOY_REMOTE_PATH
while [ "${remote%/}" != "$remote" ]; do remote=${remote%/}; done
bad_path() { die ".deploy.env: DEPLOY_REMOTE_PATH '$DEPLOY_REMOTE_PATH' is not allowed: $1"; }
[ -n "$remote" ] || bad_path "empty or /"
[ "$remote" != '~' ] || bad_path "that is your whole home directory"
if [ "$remote" = '~/example.com' ]; then
  die ".deploy.env: DEPLOY_REMOTE_PATH is still the placeholder ~/example.com from .deploy.env.example. Set it to the site's folder, for example ~/$site_host"
fi
case "$remote" in *..*) bad_path "contains .." ;; esac
case "$remote/" in */./* | *//*) bad_path "contains an empty or . component" ;; esac
[[ $remote =~ $re_path ]] || bad_path "use an absolute (/home/...) or home-relative (~/...) directory with only letters, digits, . _ - /"
case "$remote" in
  /*) rel=${remote#/} ;;
  *) rel=${remote#\~/} ;;
esac
ncomp=0
old_ifs=$IFS
IFS=/
for comp in $rel; do
  ncomp=$((ncomp + 1))
  case "$comp" in
    [A-Za-z0-9]*) ;;
    *) IFS=$old_ifs; bad_path "every folder name must start with a letter or digit ('$comp' does not)" ;;
  esac
done
IFS=$old_ifs
case "$remote" in
  /*) [ "$ncomp" -ge 3 ] || bad_path "too close to the root of the server; use the full path such as /home/<user>/$site_host" ;;
esac
last=$(printf '%s' "${remote##*/}" | tr '[:upper:]' '[:lower:]')
[ "$last" = "$site_host" ] || bad_path "the last folder must be the site's hostname '$site_host' (from DEPLOY_SITE_URL), as in ~/$site_host"
# rsync treats a path without a leading / as relative to the home directory,
# which avoids depending on the remote shell to expand ~.
case "$remote" in '~/'*) remote=${remote#\~/} ;; esac

# --- Indexing setting (as the build sees it) --------------------------------
# Shell environment wins; otherwise the last SITE_INDEXING in the env files
# Astro/Vite load for a production build. Only that one key is read.
indexing_value=${SITE_INDEXING-}
if [ -z "${SITE_INDEXING+set}" ]; then
  for f in .env .env.local .env.production .env.production.local; do
    [ -f "Website/site/$f" ] || continue
    v=$(sed -n -E 's/^[[:space:]]*(export[[:space:]]+)?SITE_INDEXING[[:space:]]*=[[:space:]]*//p' "Website/site/$f" | tail -n 1 | tr -d '\r')
    [ -n "$v" ] || continue
    v=$(printf '%s' "$v" | sed -E 's/^"(.*)"[[:space:]]*(#.*)?$/\1/; s/^'\''(.*)'\''[[:space:]]*(#.*)?$/\1/; s/[[:space:]]+#.*$//; s/[[:space:]]+$//')
    indexing_value=$v
  done
fi
if [ "$indexing_value" = 'true' ]; then indexing=on; else indexing=off; fi

# --- Git state --------------------------------------------------------------
step "Checking git: on main, clean, up to date"
branch=$(git symbolic-ref --quiet --short HEAD || true)
[ "$branch" = main ] || die "you are on '${branch:-a detached HEAD}', not main. Run: git checkout main && git pull"
[ -z "$(git status --porcelain)" ] || die "the working tree has uncommitted or untracked changes. Commit or remove them first (git status)."
ignored_public=$(git status --porcelain --ignored -- Website/site/public)
if [ -n "$ignored_public" ]; then
  printf '%s\n' "$ignored_public" >&2
  die "Website/site/public has ignored or untracked files (listed above). Astro copies public/ into the build, so they would be published. Remove them first."
fi
git fetch --quiet origin main || die "git fetch origin main failed"
[ "$(git rev-parse HEAD)" = "$(git rev-parse origin/main)" ] || die "main is not the same as origin/main. Run: git pull (and push nothing; changes reach main through pull requests)."

# --- Build and test ---------------------------------------------------------
step "Installing, type checking and testing in Website/site (indexing $indexing)"
(cd Website/site && npm ci && npm run check && npm run test:all) || die "install, type check or tests failed; nothing was uploaded"

# --- Build output checks ----------------------------------------------------
# Only dist/ is ever uploaded. dist-indexing/ is a test build and stays local.
dist=Website/site/dist
[ -f "$dist/index.html" ] || die "$dist/index.html is missing; the build did not produce a site"
if [ "$indexing" = off ]; then
  [ -f "$dist/.htaccess" ] || die "$dist/.htaccess is missing while SITE_INDEXING is off; it is what sends X-Robots-Tag: noindex"
  grep -q 'X-Robots-Tag' "$dist/.htaccess" || die "$dist/.htaccess does not set X-Robots-Tag"
else
  [ ! -e "$dist/.htaccess" ] || die "$dist/.htaccess exists although SITE_INDEXING is true; rebuild"
fi

# --- Upload ---------------------------------------------------------------
ssh_cmd=ssh
[ -z "$DEPLOY_SSH_PORT" ] || ssh_cmd="ssh -p $DEPLOY_SSH_PORT"
src="$dist/"
dest="$DEPLOY_SSH_USER@$DEPLOY_SSH_HOST:$remote/"
# -rtvz rather than -a: no -l, so symlinks are never copied (skipped); no -p,
# so new files get the server's default permissions; no -o/-g (shared
# hosting). These flags work with macOS's rsync 2.6.9 and openrsync too.
# .well-known/ and /.dh-diag (a DreamHost file, anchored to the site root)
# are excluded so --delete never removes them. The other excludes keep env
# files, macOS metadata and source maps off the server even if they end up in
# dist/.
rsync_opts=(-rtvz --delete --exclude=.well-known/ --exclude=/.dh-diag '--exclude=.env*' --exclude=.DS_Store '--exclude=*.map' -e "$ssh_cmd")

step "Dry run: what would change on the server (nothing is uploaded yet)"
rsync "${rsync_opts[@]}" --dry-run "$src" "$dest" || die "rsync dry run failed"

printf '\nUpload %s to %s and delete server files not in the build (except .well-known/ and .dh-diag)? Type yes to continue: ' "$src" "$DEPLOY_REMOTE_PATH"
answer=''
read -r answer || true
answer=$(printf '%s' "$answer" | tr '[:upper:]' '[:lower:]')
case "$answer" in
  y | yes) ;;
  *) die "aborted; nothing was uploaded" ;;
esac

step "Uploading"
rsync "${rsync_opts[@]}" "$src" "$dest" || die "rsync failed; the server may be partly updated. Fix the problem and run the deploy again."

# --- Post-deploy check --------------------------------------------------------
step "Checking $DEPLOY_SITE_URL/"
headers=$(curl -sSI --max-time 30 "$DEPLOY_SITE_URL/" | tr -d '\r') || die "could not reach $DEPLOY_SITE_URL/"
# The last status line is the site's (an HTTPS proxy may add its own first).
status=$(printf '%s\n' "$headers" | grep -E '^HTTP/' | tail -n 1 | awk '{print $2}')
[ "$status" = 200 ] || die "$DEPLOY_SITE_URL/ returned HTTP ${status:-no status}, expected 200"
robots=$(printf '%s\n' "$headers" | grep -i '^x-robots-tag:' || true)
if [ "$indexing" = off ]; then
  printf '%s\n' "$robots" | grep -qi 'noindex' || die "$DEPLOY_SITE_URL/ does not send X-Robots-Tag: noindex. Check that .htaccess reached the server."
  echo "OK: HTTP 200 and X-Robots-Tag: noindex"
else
  if printf '%s\n' "$robots" | grep -qi 'noindex'; then
    die "SITE_INDEXING is true but $DEPLOY_SITE_URL/ still sends X-Robots-Tag: noindex. Check for an old .htaccess on the server."
  fi
  echo "OK: HTTP 200 and no noindex header (SITE_INDEXING is true)"
fi
echo "Deploy finished."
