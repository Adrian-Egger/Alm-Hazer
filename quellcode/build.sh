#!/bin/sh
node pack.mjs
npx esbuild src/main.js --bundle --minify --format=iife --outfile=game.js --log-level=warning && ls -la game.js

cp game.js game-v19.js; for n in gelse hornisse gams krampus lawine foehn; do mv models/$n.json models/$n-v4.json; done
