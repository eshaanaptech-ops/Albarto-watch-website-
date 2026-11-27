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
4. Internet access is needed for Bootstrap, jQuery, GSAP, Lenis, Font Awesome, Google Fonts and the watch photographs.
   If GSAP/Lenis cannot load, the site still works — it simply shows without animations.

DESIGN DIRECTION
An editorial "watch house" look: ivory, ink-black and brass, with Cormorant Garamond for display type and
Manrope for text. The home page is a 3-slide hero ("Time is your signature", "Timeless by design", "Make every second count"):
gold Cinzel headings on deep black-green, a model wearing a watch on the right, and a giant roman-numeral
clock (SVG) behind him whose hands show the real time. Crown logo, centred menu and a "Shop Now" button in the header.

ANIMATIONS (js/motion.js)
- Preloader: counter 000 → 100, then the curtain lifts.
- Hero intro: the roman clock spins in and its hands sweep to the current time; slide text rises in.
- Hero slides change every 6.5 s (click 01 / 02 / 03 to jump); clock and photo drift with the mouse.
- Scrolling the hero lifts the text away while the clock rotates.
- Brand marquee speeds up and reverses with scroll direction.
- Collections section pins and scrolls horizontally (swipe slider on phones).
- Headings reveal word by word; images reveal with a clip-path wipe; parallax photos.
- Magnetic buttons, custom cursor with "View / Explore / Open" labels.
- Services list shows a floating photo that follows the cursor.
- Header hides on scroll down, returns on scroll up, and switches colour over light/dark sections.
- All motion is switched off automatically for visitors who prefer reduced motion.

FEATURES
- 37 catalogue items in 6 collections: Luxury, Classic, Sport, Smart, Vintage, Clocks.
- Alberto Signature house label: wall clocks, alarm clocks, pocket watch, desk piece and a house automatic.
- Featured "piece of the month" section.
- Shop with category filters, sorting, result count and "view all".
- Search panel with quick suggestions (searches brand, model, reference and collection).
- Product detail modal with specifications and approximate price.
- Cart: add, quantity +/−, remove, subtotal. Wishlist. Both saved in localStorage.
- Price guide: full table in PKR with collection tabs, count, lowest and highest price.
- Services, gallery with lightbox, about, contact form with validation, newsletter (demo).
- Fullscreen mobile menu; fully responsive for desktop, tablet and phone.
- Bottom ticker with live date/time, optional location and a visitor counter.

IMPORTANT PROJECT NOTES
- Prices are APPROXIMATE Pakistan market estimates in PKR (November 2026) prepared for this student project.
  They are not official quotations or live stock. Imported watch prices change with the exchange rate.
- "Alberto Signature" and "Vintage Edit" items are the store's own demo pieces from the project brief.
- Product photos are representative Unsplash photographs, matched by type to each item, not exact SKU photos.
- The displayed phone/email are placeholders and must be replaced with verified details before submission.
- Cart and wishlist are browser demos. No real payment is collected.
- The contact and newsletter forms do not send email or store data on a server.
- Location permission is optional. If granted, coordinates are shown locally in the ticker only.

PROJECT FILES
index.html             Main website
css/style.css          Theme, layout, responsive rules
js/products.js         Product catalogue (37 items, prices in PKR)
js/app.js              Shop logic: rendering, filters, search, price guide, modal, cart, wishlist, forms, ticker
js/motion.js           Animations, smooth scroll, header behaviour, cursor, lightbox
docs/PROJECT-REPORT.md Project overview and limitations
docs/TEST-CASES.md     Manual test checklist
docs/FLOWCHART.md      Application flow
docs/PRICE-SOURCES.md  Price-data notes

BEFORE SUBMISSION
1. Replace the placeholder phone/email/address with teacher-approved details.
2. Confirm prices and exact model references if your teacher expects factual stock data.
3. Test the site in Chrome and on a mobile screen.
4. Take screenshots of the running website for your status report.
