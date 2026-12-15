#!/bin/sh
# Builds index.html from src/ and stamps the service-worker cache version.
set -e
cd "$(dirname "$0")"
VER=$(date -u +%Y%m%d%H%M)
UPD=$(TZ=Asia/Vientiane date +"%-d %b %Y")
{
  cat src/shell.html
  echo "<script>"
  echo "const APP={subjects:[],updated:\"$UPD\"};"
  echo "const AUDIO_HAVE=new Set([$(ls audio 2>/dev/null | grep -E '^[0-9a-f]{16}\.mp3$' | sed 's/\.mp3$//;s/.*/"&"/' | paste -sd, -)]);"
  cat src/hash.js; cat src/gloss.js
  for f in data_pck.js data_pck2.js data_pck3.js data_pck4.js data_pec.js data_pec2.js data_pec3.js data_pec4.js data_pec5.js data_pec6.js data_ict.js data_ict2.js data_ict3.js data_expl.js; do cat "src/$f"; echo; done
  cat src/app.js
  echo "</script>"
  echo "</body>"
  echo "</html>"
} > index.html
sed -i "s/^const VERSION=.*/const VERSION=\"cx-$VER\";/" sw.js
echo "Built index.html ($VER)"
node "$(dirname "$0")/tools/make_module4.js"
node "$(dirname "$0")/tools/make_ictfinals.js"
