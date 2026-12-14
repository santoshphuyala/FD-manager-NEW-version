#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "$0")"
mkdir -p frontend
cp ../index.html frontend/index.html

if ! command -v cargo-tauri >/dev/null 2>&1 && ! cargo tauri --version >/dev/null 2>&1; then
  echo "Tauri CLI not found. Install it with: cargo install tauri-cli --version '^2' --locked" >&2
  exit 1
fi

echo "Building unsigned Tauri bundle from ../index.html ..."
cargo tauri build
echo "Done. Configure code signing separately before distribution."
