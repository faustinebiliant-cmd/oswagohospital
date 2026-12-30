# Oswago Hospital - Handoff: what is built, what changed, what is open (for any AI or developer)

## Live
- https://oswago-hospital.web.app (Firebase Hosting, project `oswago-hospital`). Git: github faustinebiliant-cmd/oswagohospital, branch main.
- **DOWN since 30 Dec 2026** (`firebase hosting:disable`): both addresses show "Site Not Found". The project and
  this folder are kept. To bring it back (it publishes the clean demo version) follow `HOW-TO-BRING-BACK.md`;
  never use "Rollback" in the Firebase console (old releases are the copied version).

## Built 30 Dec 2026, waits for "push" (part 2: nothing copied any more)
The site was first copied from a real hospital's website: its headings, About text,
"why choose us" cards, the 19 services in the same order, the FAQ, its insurance partner logos, its place and,
most likely, its photos. All of it is replaced:
- **Words:** every page rewritten in new wording (home title "Trusted Care, Every Day", new cards, new FAQ, new
  service descriptions and names). Address only "Dar es Salaam, Tanzania"; the map shows the whole city.
- **Photos:** all old photos deleted. Page tops and the 8-photo gallery are free Unsplash photos, listed with
  photographer and link in `PHOTO-CREDITS.md`. The 19 service cards show icons instead of photos. New tab icons drawn
  for this site (red square, white ring and cross). Pictures 2.4 MB to 1.4 MB.
- **Insurance:** the 10 insurer logos, the list and the "we accept" claim are removed.
- **Demo:** a notice at the bottom of every screen ("Demo website by Oswagotech: OSWAGO Hospital is not a real
  hospital"), `noindex` on every page, the fake organisation data for Google removed, footer "© 2026 Oswagotech".
- **Tests:** 24 checks (new: demo notice and noindex, no copied words or insurer names, every photo credited).
  Clicked through again in Edge: menu, FAQ, photo viewer and both forms work.
- Layout and colours are the site's own CSS (not copied files); only the words, photos and logos were copied.

## Built 30 Dec 2026, waits for "push" (part 1: clean-up and quality rules)
- **Scripts:** the old `js/main.js` and `js/form.js` removed. They had bugs: the appointment page used an undefined
  EmailJS template name and a `resetBooking` that did not exist, plus dead testimonial, star-rating and animation code.
  Now `js/site.js` (menu, FAQ, photo viewer, keyboard too) and `js/forms.js` (one set of form rules; clear red
  messages under each box instead of browser pop-ups and `alert`s; hidden spam box). No `onclick` in the pages.
- **Owner decisions (same as the restaurant site):** phone only, +255 750 825 721 (the Gmail address, the second
  number and the made-up footer number removed); social links and the fake "4.0 stars (46)" rating removed.
- **No emojis:** Font Awesome icons. Wording fixed ("We Are Always Ready To Help You", "State-of-the-art", © 2026).
- **Pictures:** made smaller with plain lowercase names (replaced again in part 2).
- **style.css:** 5,051 to about 4,300 lines: unused rules (testimonials, health tips, ratings, social), 139 unused
  settings and four settings that were never defined removed; duplicate rules joined only where it is safe.
  Proven with screenshots of every page (computer and phone) before and after: only the intended changes differ.
- **Small files:** on-brand `404.html`; `robots.txt` (had a "your-domain" address and hid the pictures from
  Google) and `sitemap.xml` cleaned; `site.webmanifest` has the name and the real icon paths; `.gitignore` trimmed;
  `firebase.json` keeps `tests/` and `*.md` off the web.
- **Tests:** `tests/run-all.js`, 21 checks, all pass. The forms were also clicked through in Edge (empty send shows
  the red messages; a full booking shows the success panel; Book Again resets), with the sending faked.
- **Deploy after push (owner, on the PC in this folder):** `firebase deploy --only hosting`

## Open (owner)
1. Site is down (30 Dec 2026). Bring back or delete for ever: `HOW-TO-BRING-BACK.md`.
2. If it stays up: lock the EmailJS public key to the website address (EmailJS dashboard, Account > Security).
3. The copy of the first version is still in this repository's history on GitHub (commit 43676d9): make the
   GitHub repository private (Settings > Change visibility).
