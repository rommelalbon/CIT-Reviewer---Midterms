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
  for f in data_pck.js data_pck2.js data_pec.js data_ict.js; do cat "src/$f"; echo; done
  cat src/app.js
  echo "</script>"
  echo "</body>"
  echo "</html>"
} > index.html
sed -i "s/^const VERSION=.*/const VERSION=\"cx-$VER\";/" sw.js
echo "Built index.html ($VER)"
