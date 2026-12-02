# Oudh Legal Associate

Static website for Oudh Legal Associate — Adv. Irfan Ahmad Khan, High Court Lucknow & District Courts.

## Pages
- `index.html` — home
- `practice/` — practice areas overview and one page per area
- `blog/` — blog index and articles

## Editing
Page content (practice areas and blog articles) lives in `tools/content.js`; shared layout lives in `tools/build.js`.
After editing, regenerate all pages:

```bash
node tools/build.js
```

Styles: `css/style.css`. Script: `js/main.js`.

## Advocate photo
Place the photograph at `images/irfan-adv.jpg` (portrait, about 4:5).
