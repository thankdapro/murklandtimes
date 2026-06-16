# The Murkland Times

A static website for **The Murkland Times** — the newspaper of the Swampers community.
Pure HTML/CSS/JS. No build step, no dependencies, no internet required.

Everything sits in this one folder (flat — no subfolders): the page, the styles, the
script, the font, and all images.

## Deploy to GitHub Pages (easy way — no command line)
1. Create a new repository on GitHub, e.g. **`murkland-times`** (make it Public).
2. On the repo page click **Add file → Upload files**.
3. Select **everything inside this folder** and drop it in (all files go at the repo
   root — `index.html`, `styles.css`, `app.js`, `.nojekyll`, and all the images/font). Commit.
4. Go to **Settings → Pages**.
5. Under **Build and deployment**: Source = **Deploy from a branch**,
   Branch = **main** + **/(root)**, then **Save**.
6. Wait about a minute, then visit:
   `https://<your-username>.github.io/murkland-times/`

## Deploy with git (command line)
```bash
cd "murklands deploy"
git init
git add .
git commit -m "The Murkland Times"
git branch -M main
git remote add origin https://github.com/<your-username>/murkland-times.git
git push -u origin main
```
Then enable Pages as in steps 4–6 above.

## Run locally (optional)
Double-click `index.html`, or serve the folder:
```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

In Porky we trust.
