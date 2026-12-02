#!/bin/sh
# Every 10 minutes: rebuild with the new clips and publish them.
cd "$(dirname "$0")/.."
while true; do
  sleep 600
  ./build.sh >/dev/null
  git add audio/*.mp3 index.html sw.js 2>/dev/null
  if ! git diff --cached --quiet; then
    n=$(ls audio | grep -Ec '^[0-9a-f]{16}\.mp3$')
    git -c user.name="Rommel Albon" -c user.email="rommelalbon@users.noreply.github.com" commit -q -m "Audio: $n clips recorded

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_01MnJEgtMna5cydUMLzH1E3M"
    git -c push.negotiate=true push -q 2>&1 | tail -1
    echo "$(date +%H:%M) published $n"
  fi
done
