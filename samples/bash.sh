#!/usr/bin/env bash
# comment
set -euo pipefail
name="world"
for f in *.txt; do
  echo "Hello, ${name}: $f" | grep -E '^H' > /dev/null && exit 0
done
export PATH=$HOME/bin:$PATH
