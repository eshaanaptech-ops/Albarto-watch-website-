# Application Flow

```mermaid
flowchart TD
 A[Open index.html] --> B[Load Bootstrap, jQuery and catalogue]
 B --> C[Render watch cards and price guide]
 C --> D{User action}
 D -->|Search / Filter / Sort| E[Update visible catalogue]
 D -->|Quick view| F[Open product detail modal]
 D -->|Add to cart| G[Update cart and localStorage]
 D -->|Wishlist| H[Update wishlist and localStorage]
 D -->|Contact form| I[Validate fields and show demo message]
 D -->|Navigate| J[Scroll to page section]
```
