# SaturdayFinds

Website for SaturdayFinds, a thrift clothing store. Designed and built by Pallavi V as the final project for the Web Design course at IIM Bangalore (BBA DBE).

Live site: https://pallavivasanthhh.github.io/saturdayfinds/

Plain HTML, CSS and a little JavaScript. No frameworks, no build step.

## Pages

- `index.html`: home
- `shop.html`: catalogue with search, filters, sorting and a detail popup
- `about.html`: the story behind the shop, how pieces are prepared, condition labels
- `contact.html`: contact form, sell or donate form, visit details
- `login.html`: demo login
- `bag.html`: bag and saved pieces
- `checkout.html`: single-page demo checkout (UPI, card or pay at the shop)
- `order.html`: order confirmation and earlier demo orders
- `credits.html`: photo credits

## Files

- `css/styles.css`: all styles
- `js/products.js`: sample stock
- `js/main.js`: mobile menu, bag and saved lists, login state
- `js/validate.js`: shared form checks
- `js/shop.js`, `js/bag.js`, `js/checkout.js`, `js/orders.js`, `js/forms.js`, `js/home.js`: page scripts
- `images/`: clothing photos

## Notes

The stock, prices, login, payment, shop address, hours and email are samples (the email uses the reserved .example domain). Checkout is a demo: use test card 4242 4242 4242 4242 and never a real card. The login accepts any email and a password of 4 or more characters, and nothing is sent to a server. Bag, saved pieces and login live in the browser's local storage.

Clothing photos are free Unsplash images in `images/`, credited in [CREDITS.md](CREDITS.md) and on `credits.html`. They are illustrative, not the shop's real stock. To change a piece photo, edit its `image` path in `js/products.js`.
