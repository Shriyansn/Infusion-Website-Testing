# Infusion redesign — asset setup

Preview: download the development branch ZIP, unzip it, run `python3 -m http.server 8000` from the folder and open http://localhost:8000.

The site is dependency-free HTML/CSS/JavaScript. Edit `data.js` to update event dates, board bios, teams, judges, sponsors, committee, applications and philanthropy. The countdown uses an explicit Eastern Time offset. The website uses hash routes so it works with static hosting in a repository subdirectory.

## Media

- `assets/logo-white.png`: official white Infusion logo
- `assets/video/hero.mp4`: optimized muted competition highlight reel (1080p or smaller, short loop)
- `assets/video/hero-poster.jpg`: still frame from the competition
- `assets/board/`: copy all 12 existing board photos using exact filenames in `data.js`
- `assets/photos/performance.jpg`, `teams.jpg`, `venue.jpg`, `audience.jpg`, `community.jpg`, `awards.jpg`: real Infusion photography

Missing media intentionally falls back to a wordmark, navy graphics or initials. Do not use unlicensed photos. No invented bios or ticket links are included.

## Before launch

Confirm event details, official colors and logo, ticket links, sponsors, philanthropy, committee roster, application links and history. Test desktop, mobile, keyboard navigation and video playback with actual assets. Do not change the existing domain or production repository until approval.
