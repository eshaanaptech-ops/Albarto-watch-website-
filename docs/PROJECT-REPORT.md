# Alberto Clocks & Watches — Project Report

## Project objective
Create a responsive, single-page watch catalogue website for the Alberto Clocks student eProject. The interface is based on the supplied reference recording and uses an ivory, ink-black and brass editorial style with a showroom hero (watches on a marble stand), scroll-driven animation, clear catalogue sections and straightforward navigation.

## Technologies
- HTML5 for semantic page structure
- CSS3 for layout, responsive design, hover states and transitions
- Bootstrap 5.3 for responsive grid, modal, offcanvas drawers and toast
- GSAP 3.12 + ScrollTrigger for scroll-based animation
- Lenis 1.1 for smooth scrolling
- JavaScript ES6 for catalogue interactions and browser features
- jQuery 3.7 for DOM updates and event handling

## Main sections
The site is a Single-Page Application split into 9 pages (views). Each section is tagged with `data-page`; a small router in `js/app.js` shows one page at a time with a fade-out / fade-in, updates the URL hash and the browser history, highlights the menu item and sets the browser tab title. Footer, site map and ticker appear on every page.

| Page | Sections shown |
|---|---|
| Home | Hero, brand marquee, collections, piece of the month |
| Products | Shop, smart watches, vintage, Alberto Signature clocks |
| Technology | Movements, materials, water resistance |
| Price List | Full price table |
| Store Locator | Branches and map |
| Support | Customer care / FAQ, services |
| Gallery | Photo gallery |
| About Us | Story, address, phone, email |
| Contact Us | Contact form and details |

1. Preloader, header (logo, menu, visitor counter top-right), search panel and fullscreen mobile menu
2. Showroom hero: large ALBERTO WATCHES title, stats, and a 5-watch slider on a marble stand
3. Brand marquee
4. Collections — six pinned, horizontally scrolling panels
5. Featured "piece of the month"
6. Shop with filters, search, sorting and result count
7. Technology — how automatic, quartz, solar and smart watches work, plus materials and water resistance
8. Smart watches
9. Vintage edit
10. Alberto Signature clocks
11. Price guide with collection tabs
12. Care & services
13. Support — warranty, service booking, helpline and FAQ accordion
14. Gallery with lightbox
15. About us — story, address, phone and email
16. Store locator — three branches, live map, directions and "find my nearest store"
17. Contact us — form and contact information
18. Footer with quick links, newsletter and site map
19. Fixed scrolling ticker at the bottom of the screen: date, time, location and visitor count

## Brief requirement checklist
| Requirement | Where it is met |
|---|---|
| Logo at the top, decent colour combination | Crown logo in the header; ivory / ink / brass palette |
| Menu with Products, Technology, Store Locator, Support etc. | Header nav and fullscreen mobile menu |
| Sections for types of watches and clocks, and technology | Collections, Shop, Smart, Vintage, Clocks, Technology |
| Product line-ups (Vintage, Luxury, Smart…) | Six collections: Luxury, Classic, Sport, Smart, Vintage, Clocks |
| Selecting a line-up lists all its watches | Collection panels and shop filters show the full list for that line-up |
| Watch details in a popup | Bootstrap product modal (from cards and price-list rows) |
| Price list for all watches | Price List section, filterable by collection |
| Gallery | Gallery section with lightbox |
| Site map, Gallery, About us, Contact us links | Header, mobile menu, hero top bar and footer quick links |
| About / Contact show email, address and phone | About us contact list, Contact us info column, footer |
| Continuous scrolling ticker with date, time and location (geolocation) | Fixed bottom ticker; HTML5 `navigator.geolocation` plus city-name lookup |
| Visitor count at the top right beside a logo image | Visitor badge (icon + count) in the header's right corner |
| Menu changes colour on hover and after clicking | Gold on hover; the clicked item stays gold (active) |
| Fade in / fade out menus | Fullscreen menu and search panel fade in and out |

## Interactive functions
- Product search, category filtering and sorting
- Product detail modal
- Add/remove cart items, quantity changes and subtotal
- Wishlist
- Browser localStorage persistence for cart and wishlist
- Contact form validation and demonstration success message
- HTML5 geolocation ticker (coordinates + city name) and visitor counter (counted once per browser session)
- Store locator: switch branches on an embedded map, open directions, find the nearest branch by distance
- FAQ accordion in Support
- Price guide tabs with lowest / highest price summary
- Scroll-driven animations with automatic reduced-motion fallback

## Design rationale
The reference recording uses a dark page, large photographic banners and simple catalogue sections. This version keeps that structure but presents it like a printed watch-house catalogue: alternating ivory and ink sections, one brass accent colour, large serif headings and real product photography. Animation is used to guide reading (word-by-word reveals, pinned collections, a watch slider on a marble stand) rather than as decoration. Mobile layouts switch to a fullscreen menu, two-column product cards, a swipe slider for collections and a compact price table.

## Limitations and data integrity
The provided project brief did not contain verified current product inventory, official prices or confirmed contact details. Product records, branch addresses, phone numbers and PKR prices are therefore illustrative sample data. Remote photographs are representative watch images, not guaranteed exact photographs of each listed model. The cart and form are front-end demonstrations only; there is no server, payment gateway or email delivery.
