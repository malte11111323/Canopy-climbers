# Canopy Climbers (prototype)

## Run locally
    npm install
    npm start            # http://localhost:3000

## Test on Quest 3S (WebXR needs HTTPS or localhost)
1. Enable Developer Mode, connect Quest by USB, run `adb reverse tcp:3000 tcp:3000`
2. In Quest Browser open http://localhost:3000 and press "Enter VR".
   (Solo works with just index.html; multiplayer needs server.js.)

## Publish online
Push this folder to GitHub, create a Render/Railway/Fly "Web Service":
build `npm install`, start `node server.js`. You get HTTPS + wss automatically;
the menu's server field auto-fills with the right address.
