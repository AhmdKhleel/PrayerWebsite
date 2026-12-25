# Prayer Tracker Website

Static bilingual landing page for Prayer Tracker.

## Files
- `index.html` — page structure
- `styles.css` — responsive visual design
- `script.js` — Arabic/English switching, rating and feedback handoff
- `assets/developer.jpg` — supplied developer portrait
- `assets/app-icon.png` — app icon extracted from the supplied APK
- `assets/prayer-tracker-3.4.0.apk` — downloadable Android APK

## Deploy
Upload the contents of this folder to the web root for `ahmadkhalel.com` (or your chosen app landing-page host).

Set `prayerapp.ahmadkhalel.com` to serve the separate web-app build. The landing page links to that address.

## Important
The feedback form opens the visitor's email app or WhatsApp with a prefilled message. It does not publish reviews publicly or store them on a server. A shared public review feed requires a backend (for example, a secured Supabase table and moderation policy).

Terms and privacy links point to:
- https://ahmadkhalel.com/terms
- https://ahmadkhalel.com/privacy
