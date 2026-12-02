# Electrovia ⚡

The official website for **Electrovia**, which builds smart electronics, IoT and EV power electronics from concept to mass production.

It is a static site (HTML + CSS + vanilla JS) with no build step.

## Run locally
Open `index.html` in a browser, or run:
```bash
python3 -m http.server 8000
```

## Deploy
The site is hosted with **GitHub Pages**: Settings → Pages → Deploy from branch → `main` / root.

## Customise
- Contact email and phone: `index.html` (Contact section) and `script.js` (mailto address)
- Products, prices, stats and testimonials: `index.html`
- Colours and fonts: CSS variables at the top of `styles.css`
