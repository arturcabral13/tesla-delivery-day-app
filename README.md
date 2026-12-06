# Tesla Model Y Juniper Delivery Assistant

Mobile-first delivery inspection checklist for the 2026 Tesla Model Y Juniper.\n\n[Try the live demo](https://tesla-delivery-checklist.poeticbiscuit32.chatgpt.site/)

## Features

- Original 3D Model Y with drag-to-rotate controls and tappable inspection markers\n- All inspection zones are also available as regular buttons when WebGL is unavailable\n- Interactive 171-item delivery-day checklist
- Progress tracking by section
- Critical issue logging
- Notes for checklist items and sections
- Photo taken tracking
- Printable delivery report
- Light and dark mode
- Local progress saving on your device
- Offline support after the app is loaded from an HTTPS host

## How To Use

Open the app on your phone, complete each inspection item during delivery, add notes for anything important, and mark any serious problem as failed. Failed items automatically appear in the Critical Issues page.

The demo works in your phone’s browser. To run locally, serve the repository root with a static file server. The WebGL model is built in \x60juniper.js\x60 and needs no external assets or libraries. Its exterior details are based on [Tesla’s Model Y refresh overview](https://www.tesla.com/learn/introducing-new-model-y); the mesh is original, not Tesla’s in-car model.

## Privacy

Inspection progress, notes, and VIN are saved only in your browser's local storage. They are not sent anywhere by this app.
