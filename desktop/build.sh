#!/bin/sh
set -eu
cd "$(dirname "$0")/.."
NA_POLYAH_EXPORT=1 npm run build
rm -f desktop/site.zip
(
  cd out
  zip -qr ../desktop/site.zip .
)
cd desktop
GOOS=windows GOARCH=amd64 go build -ldflags "-H windowsgui -s -w" -o ../release/Na-polyah.exe .
