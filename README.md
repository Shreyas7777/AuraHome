# AuraHome — Luxury Home Services & Concierge

A luxury home services and concierge web application featuring upfront pricing, rapid 45-minute express dispatch, AI photo diagnostics, live job tracking with OTP verification, a digital service vault, and an Annual Maintenance Concierge (AMC) program.

Built with a dual-mode architecture that runs as a static demo on GitHub Pages (`localStorage`) and as a full-stack PHP/MySQL application on XAMPP.

**Live Storefront:** [shreyas7777.github.io/AuraHome](https://shreyas7777.github.io/AuraHome/)  
**Live Admin Dashboard (Demo):** [shreyas7777.github.io/AuraHome/admin/](https://shreyas7777.github.io/AuraHome/admin/)

> **Tip for Reviewers:** Place a test booking on the main site, then open the Admin Dashboard link above to see your booking, OTP codes, and revenue KPIs update in real time.

---

## Features

### Customer Storefront (`index.html`)
- **Express 45-Min Dispatch Mode:** Toggleable rapid-dispatch mode that filters for 45-minute ready specialists and dynamically updates pricing and banners.
- **AI Photo Instant Quote:** Upload an issue photo (or test built-in samples like *Leaking Pipe*, *AC Error E4*, or *Sofa Stain*) for an instant price range, parts breakdown, and one-click add-to-bag.
- **Curated Services & Smart Search:** Category filtering (`AC & Appliances`, `Deep Cleaning`, `Salon & Spa`, `Electrical`, `Plumbing`), live search dropdown, and pre-visit 5-minute video consultation booking.
- **Repeat Pros & Multi-Service Day Pass:** Direct re-booking with previously favorited technicians and a custom 3-specialist Day Pass builder with flat 20% bundle savings.
- **Booking Bag & Checkout Drawer:** Slide-out cart with smart add-on bundles, arrival slot selection, custom arrival preferences (*No doorbell*, *Pet-friendly*, *Shoe covers*), and live tax/AMC discount calculations.
- **Live Job Tracker:** Interactive dispatch timeline with Start and Completion OTP verification.
- **Service Vault & Warranties:** Digital ledger of past invoices, part serial numbers, before/after notes, and one-click free warranty re-visit claims.
- **AuraHome Black AMC:** Annual membership dashboard with progress trackers, 15% service discounts, and waived convenience fees.

### Operations Admin Dashboard (`admin/`)
- **KPI Overview:** Live metrics for total bookings, total revenue, active AMC members, and pending warranty claims.
- **Bookings Management:** View booking references, dispatch types, customer details, arrival preferences, Start/End OTPs, and update job statuses (`Confirmed` → `Completed`) or delete entries.
- **AI Photo Quotes, AMC & Warranties:** Dedicated tabs to track saved AI diagnostics, manage membership statuses (`Active` / `Expired`), and resolve warranty claims (`Pending` → `Resolved`).
- **Dual-Mode Support:** `admin/index.html` syncs with `localStorage` for the live GitHub Pages demo, while `admin/admin.php` connects directly to MySQL.

---

## Tech Stack

- **Frontend:** HTML5, Tailwind CSS (CDN), Custom CSS (`style.css`, `admin/admin.css`), Vanilla JavaScript (ES6+), Lucide Icons
- **Backend:** PHP (`api.php`, `db.php`, `admin/admin.php`) with prepared `mysqli` statements
- **Database:** MySQL / MariaDB (`aurahome_db`)
- **Fallback Persistence:** Automatic `localStorage` fallback when PHP/MySQL is unavailable

---

## Project Structure

```text
AuraHome/
├── index.html          # Main customer storefront
├── style.css           # Custom storefront styles & animations
├── script.js           # Storefront logic, cart, tracker & dual-mode API helper
├── api.php             # JSON API for bookings, AI quotes, AMC & warranty claims
├── db.php              # MySQLi database connection
├── README.md
├── imag/               # Service category photography
│   ├── ac-repair.jpg
│   ├── deep-cleaning.jpg
│   ├── electrical.jpg
│   ├── plumbing.jpg
│   └── salon-spa.jpg
└── admin/              # Operations Admin Dashboard
    ├── index.html      # Static admin dashboard (GitHub Pages / localStorage)
    ├── admin.php       # Full-stack PHP/MySQL admin dashboard (XAMPP)
    ├── admin.css       # Shared admin stylesheet
    └── admin.js        # Shared admin tab & static dashboard logic
```

---

## Local Setup (XAMPP)

1. Copy the `AuraHome` folder into `C:\xampp\htdocs\`.
2. Start **Apache** and **MySQL** from the XAMPP Control Panel.
3. Open `http://localhost/phpmyadmin` and create a database named `aurahome_db` (with tables: `bookings`, `ai_quotes`, `memberships`, `warranty_claims`).
4. Verify your MySQL credentials in `db.php` (defaults to `root` with an empty password).
5. Open the app in your browser:
   - **Storefront:** `http://localhost/AuraHome/index.html`
   - **Admin Dashboard (MySQL):** `http://localhost/AuraHome/admin/admin.php`
   - **Admin Dashboard (Static Demo):** `http://localhost/AuraHome/admin/index.html`

---

## Author

**Shreyas Yadav**  
GitHub: [@Shreyas7777](https://github.com/Shreyas7777)
