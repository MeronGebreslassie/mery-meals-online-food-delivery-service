# Mery Meals — Online Meal Delivery (Bole, Addis Ababa)

## Open the website
Double-click `index.html`. No build step or server is needed. (Fonts load from Google Fonts and the map from OpenStreetMap, so you need internet for those.)

## Owner Edit mode
1. Click **Owner Edit** in the top bar (or in the mobile menu).
2. Edit any dish price, delivery fees, phone number, street address, and opening hours directly on the page.
3. Changes save instantly to your browser's `localStorage`. Click **Owner Edit** again to switch back to customer view.
Phone, address, and hours show "to be updated" placeholders until you fill them in. Nothing is invented.

## Promo codes
`MERY10` (10% off), `BUNACOMBO` (40 ETB off a main dish + Buna), `SHAREFREE` (free delivery at 1,500 ETB food subtotal). Click a promo card or type the code in the cart.

## Orders and delay alerts
Place an order in the cart drawer to see the tracker. Use **Simulate next step** and **Simulate delay alert** to preview what customers see.

## Optional Java Spring Boot backend
Requires Java 17+ and Maven.
```
cd backend
mvn spring-boot:run
```
The API runs on `http://localhost:8080/api`. The site calls it automatically when available and silently falls back to localStorage when it isn't.

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/menu` | List dishes and prices |
| PUT | `/api/menu/{id}` | Update a price `{ "price": 500 }` |
| GET/PUT | `/api/branch` | Phone, address, hours |
| POST | `/api/orders` | Create an order |
| GET | `/api/orders`, `/api/orders/{ref}` | View orders |
| PUT | `/api/orders/{ref}/status` | `{ "status": "PREPARING", "delayed": true }` |

Data is held in memory (restarts reset it). Add a database and authentication on the write endpoints before real production use. Payments are not integrated.

## Photos
Every dish has exactly one photo, listed in `js/data.js` (`photos`). A "Photo coming soon" tile only appears for a dish with no photo. If a file path is ever wrong, the console shows which one.

## Real photos and cinematic video
Add files to `images/` (see `assets/README.txt`).g. `tibs.jpg`) and `assets/video/` (`hero.mp4`, `story.mp4`). See `assets/README.txt` for the full list. The site picks them up automatically, adds a slow cinematic zoom to photos, and falls back to the drawn art for any missing file.
