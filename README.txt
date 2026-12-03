ALBERTO CLOCKS & WATCHES — EPROJECT
===================================

TECHNOLOGIES
- HTML5
- CSS3 (custom properties, grid, flexbox, clip-path, conic gradients)
- Bootstrap 5.3 (grid, modal, offcanvas drawers, toast)
- JavaScript (ES6)
- jQuery 3.7
- GSAP 3.12 + ScrollTrigger (animation library, loaded from CDN)
- Lenis 1.1 (smooth scrolling, loaded from CDN)

No React, Tailwind, PHP, Node.js, database or build tools are required.

HOW TO RUN
1. Extract the ZIP file.
2. Open the extracted folder in VS Code.
3. Open index.html with Live Server, or double-click index.html.
4. No internet is needed: all photos, libraries, icons and fonts are stored inside the project
   (images/ and vendor/ folders). Only the Google Map and the city-name lookup need internet.

DESIGN DIRECTION
An editorial "watch house" look: ivory, ink-black and brass, with Cormorant Garamond for display type and
Manrope for text. The home page is a bright "showroom" hero: a black announcement bar, a large
"ALBERTO WATCHES" title with "More than a watch… it's a statement", Explore / View Prices buttons and a stats row;
a watch photograph standing on a CSS marble stand inside a thin gold ring (two watches, arrows and dots to switch,
auto-plays every 5 s); and "Luxury in Every Tick" in gold italic on the right. The Alberto Signature banner
shows a model in a black suit wearing a watch ("Elegance on every wrist").

ANIMATIONS (js/motion.js)
- Preloader: the gold crown draws itself, the ALBERTO letters rise in with a gold shine, then the screen splits open.
- Hero intro: the title slides up line by line, the marble stand rises, the watch drops onto it and the stats count up.
- Hero: the watch floats and tilts towards the mouse, the stand has a light sweep, the gold ring turns; arrows switch
  watches with a rotate-and-slide transition (auto every 6 s).
- Brand marquee speeds up and reverses with scroll direction.
- Collections section pins and scrolls horizontally (swipe slider on phones).
- Headings reveal word by word; images reveal with a clip-path wipe; parallax photos.
- Magnetic buttons, custom cursor with "View / Explore / Open" labels.
- Services list shows a floating photo that follows the cursor.
- Header hides on scroll down, returns on scroll up, and switches colour over light/dark sections.
- All motion is switched off automatically for visitors who prefer reduced motion.

FEATURES
- Single-Page Application with a separate page (view) for every menu item: Home, Products, Technology,
  Price List, Store Locator, Support, Gallery, About Us, Contact Us. Only one page is shown at a time;
  switching fades the old page out and the new one in, the URL hash changes (index.html#contact) and the
  browser Back / Forward buttons work. Everything is still one index.html file, as the brief requires.
- 50 catalogue items in 6 collections: Luxury (11), Classic (12), Sport (7), Smart (8), Vintage (6), Clocks (6).
- Brands from the brief: Rolex, Michael Kors, Citizen Eco-Drive and Bulova, plus Omega, TAG Heuer, Apple, Garmin and more.
- Alberto Signature house label: wall clocks, alarm clocks, pocket watch, desk piece and a house automatic.
- Featured "piece of the month" section.
- Shop with category filters, sorting, result count and "view all".
- Search panel with quick suggestions (searches brand, model, reference and collection).
- Product detail modal with specifications and approximate price.
- Cart: add, quantity +/−, remove, subtotal. Wishlist. Both saved in localStorage.
- Price guide: full table in PKR with collection tabs, count, lowest and highest price.
- Menu: Products, Technology, Price List, Store Locator, Support, Gallery, About Us, Contact Us
  (gold on hover and after click; the mobile menu and search fade in and out).
- Technology section: mechanical, quartz, solar and smart movements, materials and water resistance.
- Support section: warranty, service booking, helpline and FAQ accordion.
- Store locator: three branches, embedded map, directions, "find my nearest store" using geolocation.
- Services, gallery with lightbox, about us (address, phone, email), contact form with validation, newsletter (demo).
- Site map in the footer, linked from the header top bar, mobile menu and footer.
- Visitor counter badge in the top-right corner of the header.
- Fullscreen mobile menu; fully responsive for desktop, tablet and phone.
- Continuous scrolling ticker fixed to the bottom of the screen: live date, time, location
  (HTML5 geolocation + city name) and visitor count.

IMPORTANT PROJECT NOTES
- Prices are APPROXIMATE Pakistan market estimates in PKR (November 2026) prepared for this student project.
  They are not official quotations or live stock. Imported watch prices change with the exchange rate.
- "Alberto Signature" and "Vintage Edit" items are the store's own demo pieces from the project brief.
- Product photos are representative Unsplash photographs, matched by type to each item, not exact SKU photos.
- The displayed phone/email/addresses and the three branches are placeholders and must be replaced with
  verified details before submission. Maps use Google Maps embeds (internet needed).
- Cart and wishlist are browser demos. No real payment is collected.
- The contact and newsletter forms do not send email or store data on a server.
- Location permission is optional. If granted, coordinates are shown in the ticker and sent to a free
  reverse-geocoding service (api.bigdatacloud.net) only to look up the city name. Nothing is stored.

PROJECT FILES
index.html             Main website
css/style.css          Theme, layout, responsive rules
data/watches.json      DATA STORE: product catalogue (50 items, prices in PKR) loaded when served (Live Server)
js/products.js         Same catalogue as a fallback for double-click (file://) and the JSON loader
js/app.js              Shop logic: rendering, filters, search, price guide, modal, cart, wishlist, forms, ticker
js/motion.js           Animations, smooth scroll, header behaviour, cursor, lightbox
images/                Watch and lifestyle photographs (stored locally)
vendor/                Bootstrap, jQuery, GSAP, Lenis, Font Awesome and Google Fonts (offline copies)
docs/PROJECT-REPORT.md Project overview and limitations
docs/TEST-CASES.md     Manual test checklist
docs/FLOWCHART.md      Application flow
docs/PRICE-SOURCES.md  Price-data notes

BEFORE SUBMISSION
1. Replace the placeholder phone/email/address with teacher-approved details.
2. Confirm prices and exact model references if your teacher expects factual stock data.
3. Test the site in Chrome and on a mobile screen.
4. Take screenshots of the running website for your status report.
