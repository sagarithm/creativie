# Utkarsh & Khushi — Royal Wedding Invitation

A royal, animated interactive wedding invitation built with vanilla HTML5, CSS3, and JavaScript, designed for deployment at [weddinginvite.lovie.me](https://weddinginvite.lovie.me).

## Features

- **Interactive Royal Gate**: Tap-to-open door animation with folding flaps, sprigs, and royal elephants.
- **Background Music**: Autoplays *"Ramayana: Mangal Rang"* (A.R. Rahman, Arijit Singh & Shreya Ghoshal) with floating mute/unmute control.
- **Save the Date Dial**: Interactive mechanical date reveal counter for the wedding day.
- **Event Timeline & Ceremonies**: Beautiful cards for Mehendi, Haldi, Sangeet, Vivaah, and Reception with calendar export (.ics) and venue maps.
- **Photo Gallery & Story**: Hanging frames and love story memories.
- **RSVP Module**: Elegant guest attendance and party size reply system.
- **Personalized Guest Links**: Append `?to=Guest+Name` to personalize the greeting on the cover and farewell easel.
- **Self-Hosted Assets**: No third-party font/CDNs or tracking dependencies. Fast, private, and fully offline-capable.

## Project Structure

```
├── index.html              # Main wedding invitation page
├── vercel.json             # Vercel deployment & caching configuration
├── favicon.ico             # Favicon
├── favicon-32x32.png       # 32x32 PNG favicon
├── favicon-16x16.png       # 16x16 PNG favicon
├── apple-touch-icon.png    # 180x180 Apple touch icon
├── css/                    # Stylesheets (animations, layout, typography)
├── js/                     # Application logic, configuration & vendor libraries
├── media/                  # Video, SVG ornaments, posters, banners
├── music/                  # Audio tracks (MP3)
├── fonts/                  # Self-hosted WOFF2 and OTF fonts
└── uploads/                # Couple gallery photos
```

## Local Development

Serve with any local static HTTP server:

```bash
# Python
python -m http.server 8080

# Or npx serve
npx serve .
```

Then visit `http://localhost:8080`.

## Deployment to Vercel

1. Import the repository `sagarithm/weddinginvite` in your [Vercel Dashboard](https://vercel.com/new).
2. Framework Preset: **Other** (Static HTML).
3. Root Directory: `./`.
4. Deploy and bind the custom domain `weddinginvite.lovie.me` in Project Settings > Domains.
