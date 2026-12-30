# Oswago Hospital - Start here: the owner's map of the hospital website

## What this is
A **demo** website made by Oswagotech for a made-up clinic, OSWAGO Hospital (every page says so). It has Home, About, Services, Contact and Book an Appointment pages. A visitor can send
a message or ask for an appointment; both arrive as emails through EmailJS (free, 200 emails a month).

## The folders and files
- The five pages: `index.html` (Home), `about.html`, `services.html`, `contact.html`, `appointment.html`. `404.html` shows when a page does not exist.
- `style.css`: how everything looks (colours, sizes, phone layout).
- `js/site.js`: the phone menu button, the question answers and the photo viewer.
- `js/forms.js`: checks the two forms and sends them.
- `images/`: the photos (free Unsplash photos, see `PHOTO-CREDITS.md`) and tab icons.
- `tests/run-all.js`: the automatic checks.
- `HOW-TO-BRING-BACK.md`: how to put the website on the internet again, or take it down.
- `AGENTS.md` / `CLAUDE.md`: the rules for any AI or developer. `HANDOFF.md`: what is done and what is open.

## Check the site (on your PC, in this folder)
```
node tests/run-all.js
```
Good: about 24 lines start with `PASS` and the last line says `All checks passed`.
Bad: a line starts with `FAIL`, and the line under it says what is wrong; do not publish, send a screenshot to
Claude. If it says `Cannot find module`, you are in the wrong folder: the line must end with `Oswagohospital>`.

**Run it** after any change to the site and before every publish. It only reads the files; it changes nothing.

| Check | Aim |
|---|---|
| every file starts with an "Oswago Hospital - ..." title line | anyone can see what each file does |
| no emojis | the site uses clean icons |
| no personal email, no email links, no made-up phone numbers | your private Gmail never goes public; patients never call a fake number |
| images are 250 KB or smaller / plain names | pages open fast on phones; no broken pictures on the web server |
| no unused leftovers | no old scripts, inline click code, social links or fake ratings |
| no console.log left in scripts | no developer notes in visitors' browsers |
| style.css braces are balanced | one typing mistake cannot break the look of every page |
| site.webmanifest is valid and its icons exist | the icon shows when the site is saved to a phone's home screen |
| every link, picture and script points to a file that exists | no broken pictures or dead links |
| every page has a language, a title, one main heading, pictures with a description | Google and blind visitors' phones understand the pages |
| every page shows the real phone number | patients can always call |
| only the form pages load the email tool and the form script | no errors on the other pages |
| form pages: phone required, hidden spam box | bookings can be called back; spam robots are caught |
| structured data can be read | no broken data for Google |
| every page says it is a demo and asks Google not to list it | nobody mistakes it for a real hospital |
| nothing copied from the other hospital site | the copied words, place and insurer names never come back |
| every photo is listed in PHOTO-CREDITS.md | you can always show where each photo came from |
| phone, email, date and age checks | the visitor types real details and knows exactly what to fix |

## The website is down (since 30 Dec 2026)
It was taken off the internet on purpose. To bring it back, or take it down again, or delete it for ever, follow
`HOW-TO-BRING-BACK.md` in this folder. The clean demo version waits for you to say "push" (to save it on GitHub).

## Things only you can do
1. Decide later whether to bring the demo back (see `HOW-TO-BRING-BACK.md`).
2. Make the GitHub repository private: its history still holds the copied first version.
3. If it stays up: EmailJS dashboard, allow only the website address to use the key (Account > Security).
