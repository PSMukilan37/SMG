#!/bin/zsh
# Double-click this file in Finder to launch the site
cd "$(dirname "$0")"
echo "Starting Samu Microgreens local server..."
open http://localhost:3000
npx serve . -p 3000
