# Crème & Co. — React version

The React implementation of the Crème & Co. cream dessert shop site.

## Run it

```bash
npm install
npm run dev
```

Opens on http://localhost:5173 (or the next free port).

## Structure

```
src/
├── components/
│   ├── Header.jsx      # nav + mobile menu + cart badge
│   ├── Hero.jsx         # hero section with the signature drip animation
│   ├── Menu.jsx          # flavor cards + "add to order" interaction
│   ├── flavors.js         # shared flavor data
│   ├── Story.jsx           # about/story section
│   ├── OrderForm.jsx         # controlled order form
│   └── Footer.jsx
├── App.jsx               # composes all sections, holds cart count state
├── main.jsx              # entry point
└── index.css             # shared styling (same design system as ../../css/style.css)
```
