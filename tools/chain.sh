#!/bin/sh
# Waits for the current recording, then records the next batches in priority order.
cd "$(dirname "$0")/.."
while pgrep -f "tools/tts.py" >/dev/null; do sleep 20; done
for step in "e pck" "n pck" "qo pec" "e pec" "n pec" "qo ict" "e ict" "n ict"; do
  set -- $step
  PHASE=$1 node tools/audio_queue.js $2
  python3 tools/tts.py
done
echo CHAIN DONE
