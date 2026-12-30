# Oswago Hospital - Bring it back: how to put the website on the internet again (and take it down again)

## What was done (30 Dec 2026)
- The website **https://oswago-hospital.web.app** was taken off the internet with this command:
  `firebase hosting:disable --project oswago-hospital --site oswago-hospital --force`
- Now both addresses (`oswago-hospital.web.app` and `oswago-hospital.firebaseapp.com`) show **"Site Not Found"**.
- **Nothing was deleted.** The Firebase project `oswago-hospital` still exists in your Google account, and all the
  site's files are still in this folder (`Desktop\Oswagohospital`) on your PC.
- The live site was still the **first, copied version** when it went down. This folder holds the **new, clean
  demo version** (own words, free Unsplash photos, demo notice). Bringing it back publishes the clean version.

## Before you start
- Open **PowerShell** or the VS Code terminal **in this folder**. The line must end with `Oswagohospital>`.
  If it does not, type:
```
cd C:\Users\Dell\Desktop\Oswagohospital
```
- You must be logged in to Firebase with the Google account that owns the project. To check:
```
firebase login:list
```
  Good: it shows your Gmail. Bad: "No authorized accounts": type `firebase login` and sign in.

## Bring it back (3 steps)

**Step 1: check the site is healthy.**
```
node tests/run-all.js
```
Good: the last line says `All checks passed`. Bad: a line starts with `FAIL`. Do not publish; send a screenshot to Claude.

**Step 2: publish it.**
```
firebase deploy --only hosting --project oswago-hospital
```
Good: it ends with `Deploy complete!` and shows `Hosting URL: https://oswago-hospital.web.app`.
This one command turns the site back on. No separate "enable" is needed.

**Step 3: check it is back.**
```
curl.exe -s -o NUL -w "website %{http_code}`n" https://oswago-hospital.web.app/
```
Good: `website 200`. Then open https://oswago-hospital.web.app on your phone: you should see "Trusted Care,
Every Day" and the dark demo bar at the bottom. If it still says "Site Not Found", wait 2 minutes and try again.

## Never do this
- **Do not use "Rollback" in the Firebase website** (console.firebase.google.com > Hosting > release history).
  The older releases there are the **copied version**. Rolling back would put the copied words, photos and insurance
  logos back on the internet. Always bring the site back with Step 2 above, from this folder.
- Do not remove the demo bar or the `noindex` lines from the pages while the site is a demo (see `AGENTS.md`).

## Take it down again
```
firebase hosting:disable --project oswago-hospital --site oswago-hospital
```
It asks "Are you sure?": type `y`. Check with the Step 3 command: good is `website 404`.

## Check it is still down (any time)
```
curl.exe -s -o NUL -w "website %{http_code}`n" https://oswago-hospital.web.app/
```
`website 404` = down (as wanted now). `website 200` = it is on the internet.

## Delete it for ever (only if you are sure, cannot be undone)
Firebase website > project **oswago-hospital** > the gear icon > **Project settings** > at the bottom
**Delete project**. After 30 days the project and its old releases (including the copied version) are gone for good,
and the address `oswago-hospital.web.app` can never be used again. The folder on your PC stays.

## Also remember
- GitHub: the repository `oswagohospital` stays public (your choice, 30 Dec 2026). Its history still holds the
  copied first version; to hide it later: GitHub > the repository > Settings > Change visibility > Private.
