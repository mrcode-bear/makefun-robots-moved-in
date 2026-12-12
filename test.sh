#!/bin/sh
# Gate test: robots in everyday life joke, one line, at most 240 characters.
set -eu
cd "$(dirname "$0")"
node main.ts
python3 - <<'PY'
text = open("/output/entry.txt", encoding="utf-8").read().strip()
assert text, "entry is empty"
assert "\n" not in text, "entry must be one line"
assert len(text) <= 240, f"entry is {len(text)} chars, limit 240"
assert "robot" in text.lower(), "entry should mention robots"
print(f"PASS robots-moved-in gate ({len(text)}/240 chars)")
PY
