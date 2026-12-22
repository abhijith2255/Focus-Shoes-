# Focus Shoes – Homepage (React + Vite)

    npm install
    npm run dev        # development
    npm run build      # production build -> dist/

## Where to edit
- `src/Homepage.jsx`  – content. GSTIN, phone, address, social links are constants at the top.
  Categories, collections and best sellers are the arrays CATS, COLLECTIONS, BEST.
- `src/Homepage.css`  – styles (scoped under `.fs`, reference width 1024px).
- `public/images/`    – every image. Replace a file with the SAME name to swap it.
  `logo.png` must be a transparent PNG of the real logo (used in header and footer).

## Notes
- Font Inter is bundled (@fontsource) – no Google Fonts needed.
- "Add to Bag" raises the cart counter, hearts toggle. Both are front-end only: connect them to your store/API.
- Newsletter form only shows a thank-you message: connect it in `subscribe()`.
- Mobile menu appears below 900px.
