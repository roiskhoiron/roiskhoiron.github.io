#!/bin/bash
# Lists the missing chapter files of every started or planned week.
cd "$(git rev-parse --show-toplevel)" || exit 1
for n in $(seq 1 52); do w=$(printf 'w%02d' "$n"); m=""
  for c in 0 1 2 3 4 5 6; do [ -f "src/lib/packs/$w/$c.ts" ] || m="$m$c"; done
  [ -n "$m" ] && printf '%s:%s ' "$w" "$m"
done; echo
