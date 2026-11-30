# Split Shade

A React and Vite storefront demo for a ceiling light shade designed for shared rooms. The cart and checkout run entirely in the browser.

## Run locally

```sh
npm install
npm run dev
```

Run `npm run build` to create the static site in `dist/`.

## Update the product

Edit `src/product.js` to change the price in cents, the product photo, or its alt text. Import a replacement photo from `src/assets/`, update `image.src`, and set `image.cutout` to `false` to display it without the mask fitted to the original prototype photo. The production build uses the optimized photos in `src/assets/`.
