# pennstateinfusion.org

The website for **Infusion**, Penn State's Legends-affiliated Bollywood-fusion dance competition.
Plain HTML, CSS and JavaScript, with no build step, hosted free on GitHub Pages.

## What's where

| Page | File |
|---|---|
| Home | `index.html` |
| About (story, get involved, Legends, venue, tickets) | `about/index.html` |
| Sponsorship | `sponsorship/index.html` |
| Philanthropy: SAIVA / Penn State THON | `philanthropy/saiva/index.html`, `philanthropy/thon/index.html` |
| Board / Committee | `board/index.html`, `committee/index.html` |
| History | `history/index.html` |
| Contact | `contact/index.html` |
| Lineup, PSBDC, Applications (linked from About and the footer) | `lineup/`, `psbdc/`, `applications/` |
| Page not found + redirects from old site addresses | `404.html` |

Shared files:

- `assets/css/site.css`: colors, the background ombré, hover effects, the mobile menu
- `assets/js/site.js`: countdown, menus, hero video, footer year
- `assets/img/`: logo, favicon, `board/` photos, `teams/` white logos
- `assets/docs/`: sponsorship packets (PDF)
- `assets/video/`: hero video (see below)

The menu and footer are repeated on every page. **If you change one, make the same change on every page.** Search the project for the text you're changing to find every copy.

## Yearly update checklist

1. **Show date:** edit `SHOW_START` and `SHOW_END` at the top of `assets/js/site.js`, then update the date text on `index.html` and in the tickets sections on `index.html` and `about/index.html`.
2. **Tickets:** replace the Ticketmaster and after-party links (search for `ticketmaster` and `flite.city`).
3. **Lineup:** replace the team logos in `assets/img/teams/` (white logo on a transparent background, PNG, about 480px) and the names in `lineup/index.html` and in the homepage strip in `index.html`.
4. **Board:** replace the photos in `assets/img/board/` (3:2 landscape, 900×600 JPG, about 100 KB each) and the names and roles in `board/index.html`.
5. **Committee:** update the names in `committee/index.html`.
6. **Applications:** change the status labels and links in `applications/index.html` and in the Get involved tiles on `about/index.html`.
7. **Sponsorship packets:** put the new PDFs in `assets/docs/` and update the two links in `sponsorship/index.html`.
8. **Philanthropy:** update `philanthropy/` pages and the Philanthropy dropdown in the menu (every page).
9. **History:** add last season to the top of the list in `history/index.html`.

## Hero video

The homepage plays `assets/video/hero.mp4` behind the logo and countdown. Until that file exists, the page shows the navy-and-gold background instead.

- 15–25 seconds of real competition footage, loops cleanly, no audio
- 1920×1080 H.264 MP4, under 8 MB
- Name it `hero.mp4` and put it in `assets/video/`

## Fonts

- Inner pages: Cormorant Garamond (headings) and Montserrat (text), from Google Fonts.
- Homepage: Instrument Serif (headings), **Aeonik** (text) and **Clash Display** (date, countdown, Learn more).
  Aeonik (CoType Foundry) is a paid font. Until a web license is bought and the font files are added, the page falls back to Inter Tight.
  Clash Display is free from fontshare.com. Until its files are added, it falls back to Archivo.

## Publishing

GitHub Pages publishes the `main` branch automatically. Changes go live about a minute after each push.

**Moving pennstateinfusion.org to this site** (do this only once the new site is approved):
1. In the repo, go to **Settings → Pages → Custom domain**, enter `pennstateinfusion.org` and save. GitHub adds a `CNAME` file.
2. At the domain registrar, point the domain at GitHub Pages: `A` records to `185.199.108.153`, `185.199.109.153`, `185.199.110.153` and `185.199.111.153`, and a `CNAME` record for `www` to `<your-username>.github.io`.
3. Once the HTTPS certificate is issued (it can take up to a day), turn on **Enforce HTTPS**.

Old addresses such as `/Team/`, `/commitee/` and `/History/` redirect to the new pages automatically through `404.html`.
