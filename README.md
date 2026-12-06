# Tesla Delivery Day Assistant

Mobile-first U.S. new-delivery assistant for the 2026 Model Y Juniper, current Model 3 Highland, and production Cybertruck.\n\n[Try the live demo](https://tesla-delivery-checklist.poeticbiscuit32.chatgpt.site/)

## Features

- Three-way vehicle selector with a matched 3D model and inspection zones
- Model-specific inspections with separate local progress, notes, VIN and reports for each vehicle
- Quick Check with 19–20 prioritized items per vehicle and a full inspection one tap away; both views use the same saved item IDs
- N/A for equipment that varies by trim, build or order
- All inspection zones also work without WebGL
- Progress tracking by section
- Critical issue logging
- Notes for checklist items and sections
- One Add photo picker for camera, gallery or files, saved locally (up to three photos per item)
- Downloadable issue report with embedded photos; print or save as PDF
- Printable delivery report
- Light and dark mode
- Local progress saving on your device
- Offline support after the app is loaded from an HTTPS host

## How To Use

Open the app on your phone and choose your vehicle. Start in Quick Check for the essentials, or switch to Full inspection for every item. Add notes for anything important, and mark any serious problem as failed. Failed items automatically appear in the Critical Issues page.

The demo works in your phone’s browser. To run locally, serve the repository root with a static file server. The WebGL model is built in \x60juniper.js\x60 and needs no external assets or libraries. Its exterior details are based on [Tesla’s Model Y refresh overview](https://www.tesla.com/learn/introducing-new-model-y); the mesh is original, not Tesla’s in-car model.

## Privacy

Inspection progress, notes, and VIN stay in this browser. Photo attachments are resized locally and saved in IndexedDB, not uploaded. They survive refreshes on the same site and browser profile, but do not sync to other devices. Clearing site data or resetting that model's inspection removes its saved photos. Use Export Summary to keep a standalone HTML report or print it to PDF. Review the VIN, notes and pictures before sharing an export.

Rebuild the Cybertruck asset from the retained source GLB with `node scripts/prepare-cybertruck.mjs assets/cybertruck.glb assets/cybertruck-studio-v3.glb` after installing the Three.js dependency.
