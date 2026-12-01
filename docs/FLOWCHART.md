# Application Flow

```mermaid
flowchart TD
 A[Open index.html] --> B[Load Bootstrap, jQuery, GSAP, Lenis and catalogue]
 B --> C[Render featured piece, shop, smart, vintage, clocks and price guide]
 C --> P[Logo reveal: crown draws, ALBERTO shines, screen splits open]
 P --> H[Hero intro: title rises, stand lifts, watch drops in, stats count up]
 H --> D{User action}
 D -->|Search / Filter / Sort| E[Update shop grid and result count]
 D -->|Collection panel| E
 D -->|Product card / price row| F[Open product detail modal]
 D -->|Add to cart| G[Update cart and localStorage]
 D -->|Wishlist| W[Update wishlist and localStorage]
 D -->|Price guide tab| T[Filter price table and summary]
 D -->|Contact form| I[Validate each field and show demo message]
 D -->|Menu link| PG[Fade out current page, show chosen page, fade in, update URL and menu highlight]
 D -->|Scroll| J[Smooth scroll and scroll-triggered animations]
 D -->|Store locator| L{Which action?}
 L -->|Pick a branch| M[Move map to that branch]
 L -->|Find nearest| N[Geolocation, distance to each branch, select nearest]
 B --> K[Start ticker: date and time every second]
 K --> Q{Location permission}
 Q -->|Allowed| R[Show coordinates, then city name]
 Q -->|Denied| S[Show default: Karachi, Pakistan]
 B --> V[Visitor counter +1 per session, shown in header badge and ticker]
```

# Data Flow Diagram — Level 0 (context)

```mermaid
flowchart LR
 U([Visitor]) -- clicks, search text, form input --> S((Alberto website))
 S -- products, prices, details popup, store map --> U
 D[(data/watches.json)] -- product records --> S
 B[(Browser localStorage)] <-- cart, wishlist, visitor count --> S
 G([Browser Geolocation API]) -- latitude / longitude --> S
 R([Reverse-geocoding service]) -- city name --> S
 M([Google Maps embed]) -- store map --> S
```

# Data Flow Diagram — Level 1

```mermaid
flowchart TD
 U([Visitor])
 D[(watches.json / products.js)]
 L[(localStorage)]
 P1[1.0 Load catalogue]
 P2[2.0 Browse and filter products]
 P3[3.0 Show product details popup]
 P4[4.0 Manage cart and wishlist]
 P5[5.0 Build price list]
 P6[6.0 Ticker: date, time, location]
 P7[7.0 Count visitors]
 P8[8.0 Locate nearest store]
 P9[9.0 Validate contact form]
 D --> P1 --> P2
 U -- line-up / search / sort --> P2 -- product cards --> U
 U -- card click --> P3 -- specifications and price --> U
 U -- add / remove --> P4 <--> L
 P1 --> P5 -- price table --> U
 P6 -- date, time, place --> U
 P7 <--> L
 P7 -- count --> U
 U -- allow location --> P8 -- nearest branch, distance, map --> U
 U -- name, email, message --> P9 -- errors or confirmation --> U
```
