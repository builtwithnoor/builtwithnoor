# Built With Noor — Digital Studio Website

Independent web design & development studio site.

## Quick Start

```bash
# Install dependencies
npm install

# Run locally
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Publish

### Option A — Netlify (easiest)
1. Run `npm run build`
2. Go to https://app.netlify.com/drop
3. Drag the `dist` folder onto the page
4. Done — you get a live URL

### Option B — Netlify / Vercel via Git
1. Push this folder to a GitHub repo
2. Import the repo in Netlify or Vercel
3. Build command: `npm run build`
4. Publish directory: `dist`
5. Deploy

## Project Structure

```
built-with-noor/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── public/
│   └── favicon.svg
└── src/
    ├── main.jsx
    ├── index.css
    └── App.jsx          ← full site component
```

## Notes

- Forms save inquiries in memory only (refresh clears them). Connect Formspree, Basin, or a serverless function for real lead capture.
- Cal.com booking uses the URL in `CONFIG` inside `App.jsx`.
- Three.js and GSAP are loaded from CDN — no extra install needed.
