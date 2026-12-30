# Oswago Hospital - Rules: what every AI assistant and developer must follow on this site

Read `HANDOFF.md` first (what is built, what is open). The owner's own guide is `START-HERE.md`.

## The site
**A demo website by Oswagotech.** OSWAGO Hospital is made up. It was first copied from a real hospital's site; on 30 Dec 2026 every
copied word, photo and logo was replaced. Every page shows a demo notice and asks Google not to list it (`noindex`).

A plain website: HTML pages, one `style.css`, two small scripts in `js/`. No build step, nothing to install.
The two forms (Contact, Book an Appointment) send emails through EmailJS straight from the visitor's browser.
It is published on Firebase Hosting (project `oswago-hospital`); `firebase.json` keeps tests and guides off the web.

| File | What it does |
|------|--------------|
| `index.html`, `about.html`, `services.html`, `contact.html`, `appointment.html` | the five pages |
| `404.html` | shown when an address does not exist (its own small styles) |
| `style.css` | every style; each section starts with its own `:root` settings, phone sizes in the `@media` parts |
| `js/site.js` | phone menu button, question answers (FAQ) and the photo viewer (every page) |
| `js/forms.js` | checks and sends the two forms (only on contact and appointment, after the EmailJS script) |
| `PHOTO-CREDITS.md` | where every photo comes from (all Unsplash License) |
| `tests/run-all.js` | the checks: `node tests/run-all.js` must end with "All checks passed" |

## Rules
1. **No emojis** anywhere on the site. Icons are Font Awesome: `<i class="fa-solid fa-phone" aria-hidden="true"></i>`.
2. **Every file starts with a banner** `Oswago Hospital - <Area>: <what it does>` in the file's comment style.
3. **Phone only, no email shown.** The public number is +255 750 825 721. Never put a personal email, made-up numbers or `mailto:` links on the site.
4. **No social links and no star ratings** until the owner gives real accounts and real reviews.
5. **No dead code.** When something is replaced, remove the old code and its CSS. Remove only what is proven unused, then run the tests.
6. **No inline code in the pages:** no `onclick`, `onsubmit` or `style="..."`. Clicks are wired in `js/site.js` / `js/forms.js`; hide things with the `hidden` attribute.
7. **CSS settings order matters:** a `:root` setting written at the top level must stay before the `@media` blocks that change it for phones. Never join two copies of a rule across an `@media` block.
8. **Pictures:** at most 250 KB each (about 900 px wide), plain names (small letters, numbers and dashes: `child-health.jpg`), `.jpg`/`.png`/`.ico` only, and an `alt` that says what the photo shows. Firebase is case-sensitive: the name in the page must match the file exactly.
9. **Forms:** one submit handler per form (in `js/forms.js`), Tanzanian mobile numbers only (07/06 or 255), the hidden `website` box against spam robots, no `console.log`, messages in CSS classes.
10. **EmailJS keys are public keys** by design. The field names (`firstName`, `lastName`, `email`, `phone`, `date`, `time`, `gender`, `age`, `notes`, `message`) and `service` are used by the EmailJS email templates: do not rename them without changing the templates.
11. **Run `node tests/run-all.js` after every change**, and add a check when you add a new rule.
12. **Update `HANDOFF.md` and `START-HERE.md`** with every change. Changes stay uncommitted until the owner says "push".
13. **Nothing copied.** Write every sentence yourself; never copy text, photos, logos or layouts from another
    website. New photos only from Unsplash (or the owner's own), each one listed in `PHOTO-CREDITS.md`.
    No real companies' logos (insurers, banks, phone networks) and no claims of partnerships.
14. **Stays a demo:** keep the demo notice, `noindex` and no "MedicalOrganization" data, unless it becomes a real client's site.
15. Explain every change to the owner in plain English, before and after.
