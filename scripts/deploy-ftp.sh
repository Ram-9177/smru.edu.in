#!/usr/bin/env bash
# Publishes out/ over FTP (with TLS) to the folder the website is served from: the same place FileZilla uploads to.
# CI runs it (the deploy job in seo-hardening-ci.yml) when the FTP secrets are set; deploy-cpanel.sh is the SSH way.
#
#   FTP_HOST, FTP_USER, FTP_PASSWORD   the FileZilla login
#   FTP_PATH      the site's folder as that login sees it (default /)
#   FTP_PORT      default 21
#   FTP_PINNED_PUBKEY  optional "sha256//…": accept only this server key (for a host whose certificate is the
#                 hosting company's and so does not carry the site's name)
#   FTP_PARALLEL  how many files go at the same time (default 4; hosts limit the connections per visitor)
#   FTP_BATCH     files per batch (default 200)
#   DEPLOY_MODE   dry-run (default: list the changes, send nothing) or live
#   DEPLOY_COMMIT with DEPLOY_REPO: send only if this commit is still the tip of main there
#
# FTP cannot compare contents, so the server keeps a list of what it holds (.deploy-manifest: a checksum per file).
# Only files whose checksum differs are sent: _next/ first so no page is ever ahead of its scripts, .htaccess last.
# They go in batches, several at a time, and the list is updated after each batch: a run that stops half way is
# started again and carries on from the last finished batch. Nothing on the server is deleted.
set -euo pipefail

fail() { echo "deploy: $*" >&2; exit 1; }

mode="${DEPLOY_MODE:-dry-run}"
host="${FTP_HOST:-}" user="${FTP_USER:-}" pass="${FTP_PASSWORD:-}" port="${FTP_PORT:-21}"
base="/${FTP_PATH:-/}"
base="${base//\/\//\/}"
base="${base%/}"

parallel="${FTP_PARALLEL:-4}" batch="${FTP_BATCH:-200}"
for number in "$parallel" "$batch"; do
  [[ "$number" =~ ^[1-9][0-9]*$ ]] || fail "FTP_PARALLEL and FTP_BATCH must be whole numbers above 0, not '$number'"
done

case "$mode" in dry-run | live) ;; *) fail "DEPLOY_MODE must be dry-run or live, not '$mode'" ;; esac
[ -n "$host" ] && [ -n "$user" ] && [ -n "$pass" ] || fail "FTP_HOST, FTP_USER and FTP_PASSWORD must all be set"
for needed in index.html .htaccess _next; do
  [ -e "out/$needed" ] || fail "out/$needed is missing; run npm run build first"
done

if [ -n "${DEPLOY_COMMIT:-}" ]; then
  tip="$(git ls-remote "${DEPLOY_REPO:?}" refs/heads/main 2>/dev/null | cut -f1)" || true
  [ -n "$tip" ] || fail "cannot read main from $DEPLOY_REPO"
  if [ "$tip" != "$DEPLOY_COMMIT" ]; then
    echo "deploy: main has moved on to ${tip:0:7}; its own run publishes it, nothing was sent"
    exit 0
  fi
fi

work="$(mktemp -d)"
trap 'rm -rf "$work"' EXIT
url="ftp://$host:$port$base"

# The login goes in a file only this run can read, never on a command line (those show in process lists and logs).
quoted() { local s="${1//\\/\\\\}"; printf '%s' "${s//\"/\\\"}"; }
(
  umask 077
  {
    echo "user = \"$(quoted "$user:$pass")\""
    echo "silent"
    echo "show-error"
    echo "globoff"
    echo "connect-timeout = 30"
    echo "retry = 3"
    echo "ftp-create-dirs"
    # TLS always, except against a test server on this machine
    if [ "${FTP_TLS:-on}" = off ]; then
      case "$host" in 127.0.0.1 | localhost) ;; *) fail "FTP_TLS=off is only for a test server on this machine" ;; esac
    else
      echo "ssl-reqd"
      if [ -n "${FTP_PINNED_PUBKEY:-}" ]; then
        echo "insecure"
        echo "pinnedpubkey = \"$(quoted "$FTP_PINNED_PUBKEY")\""
      fi
    fi
  } >"$work/login"
)
ftp() { curl -K "$work/login" "$@"; }

# The live site has a home page. A wrong folder, or the account's home folder, does not.
listing="$(ftp --list-only "$url/")" || fail "cannot sign in to $host or list $base/ (see the line above)"
grep -qx 'index\.html' <<<"$(tr -d '\r' <<<"$listing")" || fail "$base/ on $host does not look like the live site: it has no index.html"

# What the server holds, by its own list; none yet means everything is sent once.
: >"$work/remote"
code=0
ftp -o "$work/remote" "$url/.deploy-manifest" 2>"$work/err" || code=$?
case "$code" in
  0) ;;
  78 | 19) : >"$work/remote" ;; # no such file yet
  *) cat "$work/err" >&2; fail "cannot read the server's list of files" ;;
esac

(cd out && find . -type f ! -name .DS_Store ! -name .deploy-manifest -print0 | sort -z | xargs -0 sha256sum) >"$work/local"
# held: what the server has that matches this build. A file about to be replaced is not in it until it has been sent.
comm -12 <(sort "$work/local") <(sort "$work/remote") >"$work/held"
comm -23 <(sort "$work/local") <(sort "$work/remote") >"$work/todo"
sed -E 's/^[0-9a-f]+ [ *]\.\///' "$work/todo" >"$work/changed"

grep '^_next/' "$work/changed" >"$work/1" || true
grep -v '^_next/' "$work/changed" | grep -vx '\.htaccess' >"$work/2" || true
grep -x '\.htaccess' "$work/changed" >"$work/3" || true
total="$(wc -l <"$work/changed" | tr -d ' ')"

save_list() { ftp -T "$work/held" "$url/.deploy-manifest" >/dev/null || fail "the server's list was not updated; run it again"; }

send() {
  local label="$1" list="$2" count part sent=0
  count="$(wc -l <"$list" | tr -d ' ')"
  echo "deploy: $label: $count files to send"
  cat "$list"
  [ "$mode" = live ] && [ "$count" -gt 0 ] || return 0
  rm -f "$work"/part.*
  split -l "$batch" "$list" "$work/part."
  for part in "$work"/part.*; do
    # each file and its address, in order
    BASE_URL="$url" node -e '
      const lines = require("fs").readFileSync(0, "utf8").split("\n").filter(Boolean);
      const q = (s) => s.replace(/\\/g, "\\\\").replace(/"/g, "\\\"");
      for (const p of lines) {
        console.log(`upload-file = "${q("out/" + p)}"`);
        console.log(`url = "${q(process.env.BASE_URL + "/" + p.split("/").map(encodeURIComponent).join("/"))}"`);
      }' <"$part" >"$work/batch"
    ftp --parallel --parallel-max "$parallel" --fail-early -K "$work/batch" >/dev/null \
      || fail "$label: the upload stopped after $sent of $count; run it again, it carries on from here"
    # these are on the server now: move their lines from the to-do list to the held list
    awk 'NR == FNR { sent[$0]; next } { name = $0; sub(/^[0-9a-f]+ [ *]\.\//, "", name) } name in sent' \
      "$part" "$work/todo" >>"$work/held"
    save_list
    sent=$((sent + $(wc -l <"$part")))
    echo "deploy: $label: $sent of $count sent"
  done
}

# Files about to be replaced leave the server's list first, so a run that stops never leaves a wrong entry in it.
if [ "$mode" = live ] && [ -s "$work/remote" ] && [ "$total" -gt 0 ]; then save_list; fi

send "_next/" "$work/1"
send "pages and assets" "$work/2"
send ".htaccess" "$work/3"

if [ "$mode" = live ]; then
  echo "deploy: done, $total files to send, all sent"
  [ -z "${GITHUB_OUTPUT:-}" ] || echo "published=yes" >>"$GITHUB_OUTPUT"
else
  echo "deploy: dry run, $total files to send, nothing was sent"
fi
