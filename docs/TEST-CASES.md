# Manual Test Checklist

| No. | Test | Expected result |
|---|---|---|
| 1 | Open index.html | Gold crown draws itself, ALBERTO letters shine in, the screen splits open and the hero animates in |
| 2 | Click the hero arrows (or wait 6 s) | The next of the 5 watches rotates in on the marble stand; the counter (01 / 05) and caption change |
| 3 | Move the mouse over the hero (desktop) | The watch tilts towards the pointer; the gold ring cursor trails the dot and grows over links |
| 4 | Use the navigation / menu links | The current page fades out and the chosen page fades in; only that page is shown; the menu item is highlighted; the URL ends in #page-name; the browser Back button returns to the previous page |
| 5 | Scroll through Collections (desktop) | Section pins and panels move horizontally; on phones it is a swipe slider |
| 6 | Click a collection panel (Luxury / Classic / Sport) | Shop opens filtered to that collection |
| 7 | Select a shop category | Shop shows matching items and the result count updates |
| 8 | Change sort order | Items reorder by the selected rule |
| 9 | Open search, type "Omega" and press Search | Shop shows only Omega items with a "Clear" option |
| 10 | Click a product card | Product modal opens with specifications and approximate PKR price |
| 11 | Add a product to cart | Cart icon bumps, count updates, toast appears |
| 12 | Open cart, use + / − / × | Quantity and subtotal update; item is removed at zero |
| 13 | Save / remove a wishlist item | Heart fills, wishlist count and drawer update |
| 14 | Refresh the page | Cart and wishlist remain (localStorage) |
| 15 | Choose a Price guide tab | Table shows only that collection with count, lowest and highest price |
| 16 | Submit an empty contact form | Each invalid field shows its own error message |
| 17 | Submit a valid contact form | Demo confirmation appears; no email is sent |
| 18 | Click a gallery photo | Photo opens in a lightbox; click or Esc closes it |
| 19 | Resize to mobile width | Fullscreen menu, two-column cards, price table fits the screen |
| 20 | Check the bottom ticker | Ticker stays fixed at the bottom while scrolling; date and time update every second; visitor count shown |
| 21 | Turn on "reduce motion" in the OS | Site shows all content without animations |
| 22 | Allow location when the browser asks | Ticker shows your coordinates, then your city name |
| 23 | Block location | Ticker shows "Location permission denied — showing store: Karachi, Pakistan" |
| 24 | Look at the header's top-right corner | Visitor badge shows the count; it rises by one in a new browser session |
| 25 | Hover a menu item, then click it | Item turns gold on hover and stays gold (active) after the click |
| 26 | Open and close the mobile menu / search | Panel fades in and fades out |
| 27 | Open Store Locator and pick a branch | Map moves to that branch; the card is highlighted; Directions opens Google Maps |
| 28 | Click "Find my nearest store" and allow location | Each card shows its distance and the nearest branch is selected |
| 29 | Open Support and click an FAQ question | Answer expands; the previously open one closes |
| 30 | Click "Site map" (top bar, mobile menu or footer) | Page scrolls to the site map listing every section |
| 31 | Open About us | Address, phone and email are listed |

Note: Internet access is required for CDN libraries, Google Fonts and remote image assets.
