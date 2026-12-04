#!/bin/sh
# Waits for the current recording, then records the rest of the Adolescence audio in priority order.
cd "$(dirname "$0")/.."
while pgrep -f "tools/tts.py" >/dev/null; do sleep 20; done
for ph in qo e n; do
  PHASE=$ph node tools/audio_queue.js pec
  python3 tools/tts.py
done
echo CHAIN DONE
