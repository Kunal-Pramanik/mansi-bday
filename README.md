# ✦ Manasi's Midnight Universe

A cinematic, interactive birthday website for **Manasi**: Lady Gaga, Billi o ki Mata, Her Highness BilliGami Devi.

It's pure **HTML + CSS + vanilla JavaScript**. There's no framework, no build step, no backend and no API keys. Fonts are bundled locally, so the site makes no external requests at all.

---

## 🌌 The experience

| # | Section | What happens |
|---|---------|--------------|
| 1 | **The Mysterious Opening** | A glowing envelope with a wax seal floats in a galaxy. Tapping *Enter Your Universe* breaks the seal, opens the envelope and sends the stars into a light-speed warp. |
| 2 | **Birthday Landing** | Her name is written in glowing gold script, letter by letter. A rotating "a.k.a." cycles through her nicknames and golden hearts float up. Tap her name for a surprise. |
| 3 | **One Year, A Thousand Memories** | Floating polaroids with tape. They tilt in 3D on hover and open into a lightbox with the full story (arrow keys and swipe work). |
| 4 | **The Many Personalities of Manasi** | Four flip cards: Bestie, Sister, Lady Gaga and BilliGami Devi. Each one has its own "mode activated" message, a funny description and animated stat bars. |
| 5 | **The Royal Cat Kingdom** | Five crowned cats (tap them, they meow), floating paw prints, rotating royal announcements, and **Summon the Cats 🐈**, which sends a parade of crowned cats across the screen with paw-print trails and a royal proclamation. |
| 6 | **Our Little Chaos** | "Classified case files" of sibling chaos, plus a *Random Nonsense Generator™* and a chaos-meter that explodes at maximum. |
| 7 | **Always There** | The emotional heart: a word-by-word headline and a golden timeline whose stars light up as you scroll. |
| 8 | **A Letter for Manasi** | A wax-sealed envelope opens, the letter slides out and appears line by line in handwriting. |
| 9 | **The Grand Finale** | A cake with candles you blow out by tapping. Then come fireworks, golden confetti, floating balloons and the final message. Birthday music has a play/pause button. |

🤫 **Secrets:** type `billi` anywhere to summon the cats, or type `manasi` for fireworks.

---

## 📁 Project structure

```
manasi-midnight-universe/
├── index.html              ← page structure (all 9 sections)
├── css/style.css           ← all styling & animations
├── js/
│   ├── config.js           ← ⭐ EDIT THIS — every text, photo & music path
│   ├── effects.js          ← starfield, warp, confetti, fireworks, sound effects
│   └── main.js             ← builds sections from config + interactions
├── assets/
│   ├── images/
│   │   ├── gallery/        ← memory-01.svg … memory-08.svg (placeholders)
│   │   └── chaos/          ← optional photos for the chaos cards
│   ├── music/              ← birthday-music-box.mp3 (placeholder track)
│   ├── icons/              ← favicon.svg, paw.svg
│   └── fonts/              ← bundled web fonts (no Google Fonts needed)
├── vercel.json             ← static hosting config for Vercel
├── VALIDATION_REPORT.md    ← what was tested
└── README.md
```

---

## ▶️ Run it locally

The site is fully static, but **use a local server** rather than double-clicking `index.html`. Some browsers restrict audio and file loading on `file://` pages.

**Option A: VS Code.** Install the *Live Server* extension, right-click `index.html`, then choose **Open with Live Server**.

**Option B: Python** (already installed on most computers):
```bash
cd manasi-midnight-universe
python -m http.server 8000
```
Then open <http://localhost:8000>.

**Option C: Node:**
```bash
npx serve .
```

---

## ✏️ Personalise everything (one file)

Open **`js/config.js`**. Every piece of text on the site lives there: her name, the greeting, nicknames, personality descriptions, cat announcements, chaos captions, the "Always There" moments, the full letter, the finale message and the music path.

Change the text inside the quotes, keep the commas, save and refresh. That's all.

### 📸 Add your real photos

1. Copy your photos into `assets/images/gallery/`. JPG, PNG and WEBP all work. Something around **1200 px wide** and under ~400 KB each keeps the site fast.
2. In `js/config.js`, update the `photos` list:
   ```js
   { src: "assets/images/gallery/diwali-2025.jpg",
     caption: "Festival lights",
     date: "Diwali 2025",
     story: "The night you made sure I wasn't celebrating alone…" },
   ```
3. Delete the placeholder `memory-XX.svg` files when you no longer need them. You can add or remove as many photos as you like, and the gallery adapts.

> Polaroids crop photos to a square. The lightbox shows the full photo.
> If a path is mistyped, the site shows a "Photo not found" card instead of a broken image, so you'll spot it immediately.

**Optional chaos photos:** add `image: "assets/images/chaos/your-photo.jpg"` to any item in `chaos.items`.

### 🎵 Change the music

1. Put your song in `assets/music/`, for example `our-song.mp3`.
2. In `js/config.js`, set:
   ```js
   music: { src: "assets/music/our-song.mp3", title: "Our song", volume: 0.6 },
   ```

The included `birthday-music-box.mp3` is an original music-box arrangement of *Happy Birthday*, synthesised for this project. Music **never autoplays**. It only starts when she presses the ♪ button (bottom-left, or in the finale).

### 🕯️ Other quick tweaks
- `finale.candles` sets the number of candles (1–9).
- `nicknames` feeds the rotating "a.k.a." line and the name-tap surprises.
- Colours live at the top of `css/style.css` under `:root`.

---

## 🚀 Deploy (GitHub + Vercel)

### 1. Push to GitHub
```bash
cd manasi-midnight-universe
git init
git add .
git commit -m "Manasi's Midnight Universe"
git branch -M main
git remote add origin https://github.com/<your-username>/manasi-midnight-universe.git
git push -u origin main
```
(Or create the repository on github.com and use **Add file → Upload files**, dragging in the *contents* of this folder.)

### 2. Connect to Vercel
1. Go to <https://vercel.com> and sign in with GitHub.
2. Click **Add New… → Project** and import the repository.
3. Set **Framework Preset** to **Other**. Leave Build Command and Output Directory **empty** and Root Directory as `./`.
4. Click **Deploy**. In about 30 seconds you get a link like `manasi-midnight-universe.vercel.app`.

Each later `git push` redeploys automatically. `vercel.json` handles clean URLs and refreshes, so refreshing any URL always loads the site.

**Without GitHub:** `npm i -g vercel`, then run `vercel` inside the folder.

---

## ♿ Accessibility & performance notes
- Every interactive element is a real `<button>` or link with labels, and keyboard focus is visible.
- The lightbox uses the native `<dialog>`, so Esc and focus handling work. Arrow keys move between photos.
- `prefers-reduced-motion` is respected: heavy animations are toned down.
- The canvas effects pause when the tab is hidden, and the effects layer only runs while particles exist.
- Fonts are self-hosted with `font-display: swap`. There are no third-party requests.

Made with love, just for her. ❤️
