# QueueSaathi

A mobile-first React PWA prototype for voice-led hospital wayfinding. All hospital directory content and guidance are local demo data. The replaceable adapter lives at `src/services/hospitalAdapter.js`.

## Run locally

Requires Node.js and npm.

```sh
npm install
npm run dev
```

Open the local URL printed by Vite. For a production build, run `npm run build`, then `npm run preview`.

## Try the visitor journey

1. Choose English, हिन्दी, or తెలుగు.
2. Tap **Get started**, review the consent, then continue.
3. Tap the microphone and say a department, or type a request. If speech recognition is unavailable, use the text field.
4. Confirm the destination, then follow the local demo counter, floor, route, token, and queue guidance.
5. Try Emergency to see the red emergency screen and `tel:108` call link. **Talk to staff** creates a request in the staff dashboard, available from the footer.
6. **End & delete session** clears the in-memory session and returns to welcome.

## Prototype limits

- Browser speech recognition support and Telugu/Hindi recognition quality depend on the browser and installed speech services. Typed requests work without speech recognition. Speech recognition may itself use browser-vendor services; QueueSaathi does not save raw audio.
- Audio replies use the browser's speech synthesis voices. Voice availability and pronunciation depend on the device.
- Hospital routes, counter assignments, token steps, and wait estimates are illustrative demo data. Confirm current directions with hospital staff. This app does not diagnose or advise on medicines.
- Offline caching begins after the app has loaded while online and the service worker has installed. Browser speech recognition is not guaranteed offline.
- Staff requests are stored only in the current page session and are not shared across devices.
