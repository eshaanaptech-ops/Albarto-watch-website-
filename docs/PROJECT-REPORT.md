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
1. Preloader, header, search panel and fullscreen mobile menu
2. Showroom hero: large ALBERTO WATCHES title, stats, and a 5-watch slider on a marble stand
3. Brand marquee
4. Collections — six pinned, horizontally scrolling panels
5. Featured "piece of the month"
6. Shop with filters, search, sorting and result count
7. Craft editorial feature
8. Smart watches
9. Vintage edit
10. Alberto Signature clocks
11. Price guide with collection tabs
12. Care & services
13. Gallery with lightbox
14. About / Our story
15. Contact form and contact information
16. Footer, newsletter and live date/time/location/visitor ticker

## Interactive functions
- Product search, category filtering and sorting
- Product detail modal
- Add/remove cart items, quantity changes and subtotal
- Wishlist
- Browser localStorage persistence for cart and wishlist
- Contact form validation and demonstration success message
- Optional geolocation ticker and visitor counter
- Price guide tabs with lowest / highest price summary
- Scroll-driven animations with automatic reduced-motion fallback

## Design rationale
The reference recording uses a dark page, large photographic banners and simple catalogue sections. This version keeps that structure but presents it like a printed watch-house catalogue: alternating ivory and ink sections, one brass accent colour, large serif headings and real product photography. Animation is used to guide reading (word-by-word reveals, pinned collections, a watch slider on a marble stand) rather than as decoration. Mobile layouts switch to a fullscreen menu, two-column product cards, a swipe slider for collections and a compact price table.

## Limitations and data integrity
The provided project brief did not contain verified current product inventory, official prices or confirmed contact details. Product records and PKR prices are therefore illustrative sample data. Remote photographs are representative watch images, not guaranteed exact photographs of each listed model. The cart and form are front-end demonstrations only; there is no server, payment gateway or email delivery.
