# Crème & Co. — Cream Dessert Shop Website

A small demo website for a cream dessert shop, built **two ways** so you can
see the same design implemented with plain HTML/CSS/JavaScript and again as a
React app — each technology kept in its own folder.

```
cream-website/
├── html/
│   └── index.html        ← static HTML page (open directly in a browser)
├── css/
│   └── style.css          ← shared stylesheet used by the HTML version
├── javascript/
│   └── main.js              ← vanilla JS: mobile nav, add-to-order, order form
└── react/                     ← full React + Vite app (own copy of the styling)
    └── src/
        ├── components/
        └── App.jsx
```

## Option 1 — HTML / CSS / JavaScript version

No build step, no install. Just open the file directly:

```
html/index.html
```

It pulls `../css/style.css` and `../javascript/main.js` via relative paths, so
keep the three folders (`html/`, `css/`, `javascript/`) sitting next to each
other.

## Option 2 — React version

```bash
cd react
npm install
npm run dev
```

Then open the URL it prints (usually http://localhost:5173).

The React version has its own copy of the stylesheet at
`react/src/index.css` so it's fully self-contained and doesn't depend on the
`css/` folder above it.

## What's on the page

- A hero with a CSS-only "pouring cream" drip animation across the top
- A flavor menu (4 cream desserts) with working "Add to order" buttons
- A short brand story section with stats
- A working order form (name, flavor, notes) with a confirmation message
- A responsive layout with a mobile nav menu

Both versions are visually and functionally identical — the React version
just rebuilds the same UI as components with React state instead of plain
DOM manipulation.
