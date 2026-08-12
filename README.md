# Happy Girlfriend's Day 💖

A romantic, single-page interactive keepsake website built with **10 complementary technologies** (`HTML`, `CSS`, `SCSS`, `TypeScript`, `JavaScript`, `SVG`, `GLSL WebGL Shader`, `JSON`, `YAML/TOML`, `Markdown`).

Designed for **zero-config deployment** on Vercel or Netlify.

---

## 🛠️ 10 Layered Technologies Stack

1. **HTML5** (`index.html`) — Page structure and WebGL canvas mounting.
2. **CSS3** (`style.css`) — Compiled browser-ready stylesheet.
3. **SCSS / Sass** (`style.scss`) — Nested styling rules, glassmorphism panel mixins, and design tokens.
4. **TypeScript** (`script.ts`) — Strongly typed `ContentConfig` interfaces, WebGL shader controller, and unlock logic.
5. **JavaScript** (`script.js`) — Compiled ES6 script executed in browser.
6. **SVG Graphics** (`bouquet.svg`) — Standalone vector illustration with class-targeted staggered flower blooming animations.
7. **GLSL Shader** (`background.glsl`) — WebGL fragment shader for deep wine/plum animated floating particle gradient background.
8. **JSON Data** (`content.json`) — External configuration store for editable password, error text, and exact love letter message.
9. **YAML / Config** (`vercel.json` & `netlify.toml`) — Deployment manifests.
10. **Markdown** (`README.md`) — Documentation & deploy instructions.

---

## ✏️ How to Customize

All custom text, password, and photo paths are centralized in **`content.json`**:

```json
{
  "password": "love",
  "errorMessage": "Oops! Try again with love! 💖",
  "heroTitle": "Happy Girlfriend's Day",
  "posterPath": "images/poster.jpg",
  "loveLetter": [
    "My love,",
    "Some people search a lifetime for a feeling I found the moment I met you...",
    "Your love"
  ]
}
```

### Changing Photo:
Drop your custom photo into `images/poster.jpg`!

---

## 🚀 Deployment Instructions

### Deploy to Vercel (Zero-Config)
1. Push repository to GitHub.
2. Import repository on [Vercel](https://vercel.com) (Preset: **Other**).
3. Click **Deploy**.

### Deploy to Netlify (Zero-Config)
1. Push repository to GitHub or open [Netlify Drop](https://app.netlify.com/drop).
2. Drag and drop this folder directly into Netlify Drop.
