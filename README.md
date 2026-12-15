# nar7n — portfolio

Personal portfolio of **V.B. Narendra**: plain HTML/CSS/JS, no build step. It has a boot sequence, an interactive terminal, project previews you can hover over, a learning-curve timeline and live GitHub/LeetCode stats.

## Edit content
Everything lives in **`data.js`**: bio, projects, journey, skills, links and stats usernames.

- LeetCode: loads live through `api/leetcode.js` (cached 1 hour). If LeetCode is unreachable, the card shows `leetcode.snapshot`.
- TryHackMe: `api/tryhackme.js` tries TryHackMe's public profile API, falling back to `tryhackme.snapshot`. TryHackMe often refuses server requests, so for a badge that always updates, set `tryhackme.badgeId` to the userPublicId from your TryHackMe badge embed code.
- Resume: replace `assets/VB_Narendra_Resume.pdf`.

## Deploy (Vercel)
1. Go to vercel.com → **Add New → Project** → import this GitHub repo.
2. Framework preset: **Other**. Leave the build command empty and the output directory as `.`.
3. Click **Deploy**. Every push to `main` redeploys.

## Run locally
```
npx serve .
```
The LeetCode card falls back to a public API when `/api` isn't running.

Hidden extras: type `help` in the terminal, try `sudo hire-me`, or enter the Konami code.

## CTF page (`ctf.html`)
- Add a CTF: append an object to **`ctfs.js`**. Each one becomes a tile, and tiles shrink automatically as the wall fills up.
- Tile colour = `difficulty` (easy → insane). A white inner ring means a writeup exists.
- Add a writeup: copy `writeups/_TEMPLATE.md` to `writeups/<slug>.md`, write it in Markdown, then set `writeup: "writeups/<slug>.md"`.
- Preview how the wall looks with lots of CTFs: open `ctf.html?demo=100`.
- Link straight to a writeup: `ctf.html#writeup/<slug>`.
