#!/bin/bash
# 获取脚本所在目录
SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
# 相对于脚本目录，指向 dist/stdio.js
node "$SCRIPT_DIR/../dist/stdio.js" "$@"