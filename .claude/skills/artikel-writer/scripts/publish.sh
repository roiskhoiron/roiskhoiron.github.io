#!/bin/bash
# Commits and pushes every new article file; with --master also releases each week that becomes complete.
# Runs for about two hours: start it in the background and start it again if writers are still busy.
# TRAILER (optional): text appended to every commit message.
cd "$(git rev-parse --show-toplevel)" || exit 1
branch=$(git branch --show-current); master=""; [ "$1" = "--master" ] && master=1
[ "$branch" = "master" ] && { echo "run this on a working branch"; exit 1; }
released() { ls src/lib/packs/w[0-9][0-9]/meta.ts | wc -l; }
end=$((SECONDS + 7000))
while [ $SECONDS -lt $end ]; do
  if [ -n "$(git status --porcelain src/lib/packs)" ]; then
    sleep 2
    # a file that does not load yet waits for its writer
    for f in $(git status --porcelain -uall src/lib/packs | awk '{print $2}' | grep -E 'w[0-9]{2}/[0-6]\.ts$'); do
      if bun -e "await import('$PWD/$f')" >/dev/null 2>&1; then git add "$f"; else echo "$(date -u +%T) does not load yet: $f"; fi
    done
    if log=$(bun run points 2>&1); then ok=1; else ok=""; echo "$(date -u +%T) $(echo "$log" | grep -E '^w[0-9]{2}.*: ' | grep -v skipped | head -5)"; fi
    if [ -n "$ok" ]; then
      git add src/lib/packs/w[0-9][0-9]/meta.ts src/lib/packs/w[0-9][0-9]/index.ts
      sed -i -E "s/[0-9]+ notes/$((125 + 38 * $(released))) notes/" AGENTS.md; git add AGENTS.md
    fi
    names=$(git diff --cached --name-only | grep -oE 'w[0-9]{2}/[0-6]' | tr '\n' ' ')
    if ! git diff --cached --quiet; then
      git commit -qm "Add plan articles: ${names:-week index}${TRAILER:+

$TRAILER}"
      git push -q -u origin "$branch" || echo "$(date -u +%T) push failed"
    fi
  fi
  if [ -n "$master" ] && git fetch -q origin master && [ "$(git ls-tree -r --name-only origin/master src/lib/packs | grep -c 'w[0-9][0-9]/meta.ts')" -lt "$(git ls-tree -r --name-only HEAD src/lib/packs | grep -c 'w[0-9][0-9]/meta.ts')" ]; then
    if bun run points --check >/dev/null 2>&1 && git merge-base --is-ancestor origin/master HEAD; then
      git push -q origin "HEAD:master" && echo "$(date -u +%T) released: $(released) weeks"
    else echo "$(date -u +%T) release held back"; fi
  fi
  sleep 10
done
