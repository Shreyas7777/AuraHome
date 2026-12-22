# AuraHome — Concierge Home Services Platform

A full-stack, editorial-style home services marketplace inspired by Urban Company. Built with a dual-storage architecture: **PHP + MySQL** for full-stack local deployment and an automatic **`localStorage` fallback** so the complete booking flow and Admin Dashboard work seamlessly as a live static demo on GitHub Pages.

## Live Demo
* **Main Website:** [https://shreyas7777.github.io/AuraHome/](https://shreyas7777.github.io/AuraHome/)
* **Admin Operations Dashboard:** [https://shreyas7777.github.io/AuraHome/admin.html](https://shreyas7777.github.io/AuraHome/admin.html)

> **Tip for Reviewers:** Place a test booking on the main website, then open the Admin Dashboard link above to see your booking, OTP codes, and revenue KPIs update in real time.

---

## Key Features
* **Express 45-Min Mode:** Quick-dispatch booking flow for urgent home repairs and services.
* **AI Photo Quote Simulator:** Interactive diagnostic estimator that recommends services and price ranges.
* **Smart Bundle Cart & Multi-Service Day Pass:** Dynamic cart drawer with bundled pricing and custom scheduling.
* **Live OTP Tracker:** Automatically generates unique booking references alongside Start & End verification OTPs.
* **Home Care AMC Membership & Service Vault:** Annual maintenance plan enrollment and one-click warranty re-visit claims.
* **Admin Operations Dashboard (`admin.php` & `admin.html`):** Real-time KPI cards (Bookings, Revenue, Active AMC Members, Pending Claims), status management, and record deletion.

---

## Tech Stack
* **Frontend:** HTML5, Tailwind CSS, Vanilla JavaScript (ES6+)
* **Backend:** PHP (REST-style JSON API)
* **Database:** MySQL (via XAMPP / phpMyAdmin)
* **Live Demo Persistence:** Browser `localStorage` fallback

---

## Project Structure
```text
AuraHome/
├── index.html       # Main customer-facing storefront & booking engine
├── admin.html       # Static Admin Dashboard (localStorage-backed for GitHub Pages)
├── admin.php        # Full-stack Admin Dashboard (MySQL-backed for XAMPP)
├── api.php          # PHP API endpoint handling bookings, quotes, AMC & warranties
├── db.php           # MySQL database connection configuration
└── imag/            # Local service category imagery
