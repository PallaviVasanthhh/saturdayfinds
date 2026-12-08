# SaturdayFinds

Website for SaturdayFinds, a thrift clothing store. Designed and built by Pallavi Vasanth as the final project for the Web Design course at IIM Bangalore (BBA DBE).

Live site: https://pallavivasanthhh.github.io/saturdayfinds/

Plain HTML, CSS and a little JavaScript. No frameworks, no build step.

## Pages

- `index.html`: home
- `shop.html`: catalogue with search, filters, sorting and a detail popup
- `about.html`: about the store and what the condition labels mean
- `contact.html`: contact form, sell or donate form, visit details
- `login.html`: demo login
- `bag.html`: bag and saved pieces, and a link to checkout

## Files

- `css/styles.css`: all styles
- `js/products.js`: sample stock and the garment drawings
- `js/main.js`: mobile menu, bag and saved lists, login state
- `js/shop.js`, `js/bag.js`, `js/forms.js`, `js/home.js`: page scripts

## Notes

The stock, prices, login, payment, shop address, hours and email are samples (the email uses the reserved .example domain). Checkout is a demo: use test card 4242 4242 4242 4242 and never a real card. The login accepts any email and a password of 4 or more characters, and nothing is sent to a server. Bag, saved pieces and login live in the browser's local storage.

Clothing photos are free Unsplash images in `images/`, credited in [CREDITS.md](CREDITS.md) and on `credits.html`. They are illustrative, not the shop's real stock. To change a piece photo, edit its `image` path in `js/products.js`.
