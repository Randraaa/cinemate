# CineMate - Movie Seat Booking Website

CineMate is a complete, production-ready cinema seat reservation platform built as a desktop-and-mobile-responsive web app. It allows users to browse showtimes, select seats interactively from a 375-seat studio map, fill out a booking form, and receive a payment confirmation ticket. It also features a fully functional password-protected admin dashboard.

## Features

1. **Now Showing / Movie Selection**: Browse available movies (1 default sci-fi movie seeded) and sessions (2 showtimes).
2. **Interactive 375-Seat Map**:
   - Visualizing rows A-O (15 rows) and columns 1-25.
   - **Tiers**: VIP/Premium (Rows A-C, gold accent), Regular (Rows D-K), and Economy (Rows L-O).
   - Visual aisle gap between columns 12 and 13.
   - Multi-seat selection (up to a maximum of 8 seats per booking).
   - Interactive sticky sidebar (on desktop) or bottom sheet (on mobile) calculating seat counts and total prices in real-time.
   - Accessible tooltips on seat hover.
3. **i18n Language Toggle**:
   - Fully supports **Bahasa Indonesia** (default) and **English**.
   - A toggle pill ("ID | EN") is always visible in the navbar.
   - Saves language selection to `localStorage` to persist across browser refreshes.
   - Instantly translates page layouts, button texts, legends, messages, and admin elements.
4. **Booking Form & Receipt**:
   - Simplistic form requiring Full Name, Email, and Phone Number.
   - Generates unique ticket receipts with a randomized booking code structure: `CM-YYYYMM-XXXX`.
   - Real-time barcode rendering.
   - Integration of a printable ticket layout (triggered by browser printing).
5. **Admin Dashboard (Password Protected)**:
   - **Login**: `admin` / `cinemate2025`.
   - **Bookings Table**: Manage statuses (Pending, Confirmed, Cancelled) and set custom expiry dates.
   - **Row Highlights**: Pending bookings whose payment expiry date has passed are highlighted in light red.
   - **Seat Maintenance**: Interactive studio seat map allowing admins to toggle seat status to "Unavailable" (Maintenance). Under-maintenance seats are disabled for general booking.

---

## Tech Stack

- **Frontend**: HTML5, Vanilla CSS3 (curated dark cinematic variables, Syne & Inter Google Fonts, micro-animations, mobile scroll-responsiveness), Vanilla JavaScript.
- **Backend**: Node.js + Express (serving static assets and providing API endpoints).
- **Database**: File-based JSON database (`database.json`), read/written atomically via synchronous transactions.

---

## Data Structure

- **Movies**: `{ id, title, genre, duration_minutes, poster_url, age_rating, synopsis }`
- **Sessions**: `{ id, movie_id, date, time, hall_name }`
- **Seats**: `{ id, session_id, row, number, tier, status, price }`
- **Bookings**: `{ id, booking_code, customer_name, email, phone, session_id, seat_ids[], total_amount, status, expiry_date, created_at }`

---

## Admin Credentials

- **Username**: `admin`
- **Password**: `cinemate2025`

---

## Getting Started

### Prerequisites

- Node.js installed (v18.0.0 or higher recommended).

### Installation

1. Open a terminal inside the project directory:
   ```bash
   npm install
   ```

### Running the Application

1. Start the server:
   ```bash
   npm start
   ```
2. Open your browser and navigate to:
   [http://localhost:3000](http://localhost:3000)

### Seed Data Details
Upon first load, if the database does not exist, it will auto-generate:
- **4 Movies**:
  1. *Echoes of the Cosmos* (Sci-Fi)
  2. *Avatar: Fire and Ash* (Sci-Fi / Action)
  3. *The Conjuring: Last Rites* (Horror)
  4. *Detective Conan: The Million-dollar Pentagram* (Anime / Mystery)
- **8 Sessions**: 2 showtimes per movie on June 15, 2026.
- **375 Seats per Session** (total 3,000 seat records across sessions)
- **15 Pre-booked Seats** distributed across 4 sample bookings.
- **5 Bookings in Admin Panel**:
  - `booking_1` (Confirmed): Budi Santoso (2 VIP seats) - Active
  - `booking_2` (Pending): Alice Watson (3 Regular seats) - Active
  - `booking_3` (Pending & Expired): Rian Wijaya (4 Economy seats) - Highlighted Red in Admin
  - `booking_4` (Cancelled): Dewi Lestari (4 VIP seats) - Released seats
  - `booking_5` (Confirmed): Ahmad Faiz (2 Regular seats) - Active
  - *Plus 4 additional individual seat bookings* to reach exactly 15 pre-booked seats.

---

## Project Structure

```
├── package.json          # Dependency and script configuration
├── server.js             # Main backend file (Express API, routes, authorization)
├── db.js                 # JSON file Database reader/writer & seeding logic
├── database.json         # Seeded file database (generated on first boot)
└── public/               # Static frontend folder
    ├── index.html        # App layout, i18n placeholders, HTML components
    ├── assets/
    │   └── cosmic_odyssey.png # Movie poster image
    ├── css/
    │   └── style.css     # Dark cinematic theme, animations, responsive layout
    └── js/
        └── app.js        # i18n logic, navigation router, state engine, admin controllers
```
