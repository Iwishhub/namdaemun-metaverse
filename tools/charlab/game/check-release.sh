#!/bin/sh
# Run on the folder that will go online: stops when the page still is a test build (engine address on this machine, or the test hook).
f="$1/index.html"; if grep -q 'file://\|window\.__E=' "$f"; then echo "TEST BUILD, do not upload: $f"; exit 1; fi; grep -q 'cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js' "$f" || { echo "engine address missing: $f"; exit 1; }; echo "ok to upload: $f"
