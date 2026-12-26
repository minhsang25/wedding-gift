# 💍 Happy Wedding — a gift website

A small static website (plain HTML + CSS + JavaScript, no build step) for my sister's wedding.

**Flow:** "Marriage: A User Manual" TV slideshow → enter both names (wrong → "Incorrect" + me crossing my arms; after 5 wrong tries → "call Mr. Otis for help") → "Surprise?" + blinking "Warning ↓" → "There's no user manual!" → the final chapter letter → our favorite moments → "And they lived happily ever after" → back to the start.

## 1. Personalize it

Edit **`config.js`**. It's the only file you need to touch.

| What | Where |
|---|---|
| Names + accepted answers | `brideName`, `groomName`, `acceptedBrideNames`, `acceptedGroomNames` |
| TV photos (4:3, landscape) | put files in `assets/photos/`, list them in `tvPhotos` |
| Surprise message, wish, advice | `surpriseMessage`, `wishParagraphs`, `adviceItems`, … |
| Gallery photos | `galleryPhotos` |
| Your gifs (wrong name / call for help) | put files in `assets/gifs/`, set `incorrectGif`, `helpGif` (empty = built-in drawings) |
| Your phone number | `helpPhone` |
| Background music (optional) | mp3 in `assets/music/`, set `music` |

Name matching ignores case, Vietnamese accents and extra spaces.

Tips:
- Resize photos to about 1600 px wide before adding them so they load fast on her phone.
- The names in `config.js` are visible to anyone who opens the page source. That's fine for a gift, but don't put anything secret there.
- You can delete the placeholder `.svg` files and the `PUT-…-HERE.txt` notes once you've added your own.

## 2. Preview locally

Double-click `index.html`, or for the most accurate preview run a tiny server in this folder:

```bash
python -m http.server 8000
# then open http://localhost:8000
```

## 3. Deploy to GitHub Pages

1. Create a new repository on GitHub, e.g. `happy-wedding` (Public; GitHub Pages on a free account needs a public repo).
2. In this folder:
   ```bash
   git init
   git add .
   git commit -m "Wedding gift website"
   git branch -M main
   git remote add origin https://github.com/<your-username>/happy-wedding.git
   git push -u origin main
   ```
3. On GitHub: **Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: `main` / `(root)` → Save**.
4. After about a minute the site is live at `https://<your-username>.github.io/happy-wedding/`.
5. Make a QR code from that URL (any free QR generator), print it, and put it in the gift box. **Scan it with your own phone first!**

To update later, edit the files, then `git add . && git commit -m "update" && git push`. Pages redeploys automatically.
