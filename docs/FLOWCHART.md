# Application Flow

```mermaid
flowchart TD
 A[Open index.html] --> B[Load Bootstrap, jQuery, GSAP, Lenis and catalogue]
 B --> C[Render featured piece, shop, smart, vintage, clocks and price guide]
 C --> P[Preloader counts to 100 and lifts]
 P --> H[Hero intro: title rises, watch hands sweep to real time]
 H --> D{User action}
 D -->|Search / Filter / Sort| E[Update shop grid and result count]
 D -->|Collection panel| E
 D -->|Product card / price row| F[Open product detail modal]
 D -->|Add to cart| G[Update cart and localStorage]
 D -->|Wishlist| W[Update wishlist and localStorage]
 D -->|Price guide tab| T[Filter price table and summary]
 D -->|Contact form| I[Validate each field and show demo message]
 D -->|Navigate / scroll| J[Smooth scroll and scroll-triggered animations]
```
