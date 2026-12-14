#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "$0")"

case "$(uname -s)" in
  MINGW*|MSYS*|CYGWIN*) ;;
  *)
    echo "Windows is required to build the NSIS/WiX setup files." >&2
    echo "Use the desktop-setup GitHub Actions workflow for a CI build." >&2
    exit 1
    ;;
esac

if [ ! -x node_modules/.bin/tauri ]; then
  echo "Tauri CLI not found. Run: npm ci (from this desktop directory)" >&2
  exit 1
fi

npm --prefix .. run build
mkdir -p frontend
cp ../index.html frontend/index.html

echo "Building unsigned Tauri Windows setup files from ../index.html ..."
npm run build
echo "Done. Output is under target/release/bundle/nsis/ and target/release/bundle/msi/."
echo "Configure code signing separately before public distribution."
