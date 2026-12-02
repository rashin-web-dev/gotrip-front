<div align="center">

# GoTrip

**A responsive hotel & restaurant booking platform — room browsing, food ordering, favorites, cart, checkout, and a user dashboard.**

Built by **Rashin Web Dev** · Full-Stack Product & MVP Development

<p>
  <a href="https://gotrip-front.latifyrashin.workers.dev/"><img src="https://img.shields.io/badge/Live_Demo-View_Site-2ea44f?style=for-the-badge&logo=vercel" alt="Live Demo"></a>
  <a href="https://github.com/rashin-web-dev/gotrip-front"><img src="https://img.shields.io/badge/GitHub-Repository-181717?style=for-the-badge&logo=github" alt="GitHub"></a>
</p>

<p>
  <img src="https://img.shields.io/badge/React-18-61DAFB?style=flat&logo=react" alt="React 18">
  <img src="https://img.shields.io/badge/Redux_Toolkit-764ABC?style=flat&logo=redux" alt="Redux Toolkit">
  <img src="https://img.shields.io/badge/Tailwind_CSS-3-38BDF8?style=flat&logo=tailwindcss" alt="Tailwind CSS">
  <img src="https://img.shields.io/badge/Create_React_App-09D3AC?style=flat&logo=react" alt="Create React App">
  <img src="https://img.shields.io/badge/Cloudflare_Workers-F38020?style=flat&logo=cloudflare" alt="Cloudflare Workers">
</p>

**Live Demo:** https://gotrip-front.latifyrashin.workers.dev/
**Repository:** https://github.com/rashin-web-dev/gotrip-front

</div>

---

## Project Overview

GoTrip is a full-stack hotel and restaurant reservation MVP. Guests discover rooms, order food, save favorites, and manage bookings through a single responsive web experience.

**What it does**
- Browse hotel rooms and view room detail pages.
- Browse a restaurant menu, view food detail, and place food orders.
- Register / log in / verify a phone number and manage a profile.
- Save favorites, keep a cart, and run a checkout flow.
- Manage account and booking-related actions from a user dashboard.

**Who it is for**
- Travelers and guests booking stays and dining.
- Hospitality operators who need a unified MVP foundation for rooms, dining, and accounts.

**Why it is technically interesting**
- A **Create React App + CRACO** build with a custom webpack tweak to exclude a dependency's source maps.
- **Redux Toolkit** for state, plus `redux-persist` to keep the food-order cart across reloads.
- A **static data layer** (`useStaticQuery` / `useStaticMutation` over bundled JSON) that lets the whole product run with no backend, while the API service structure is ready to swap in a live Django REST backend (see the `django-api` branch).

> **Demo note:** On the `master` branch, authentication, bookings, orders, and ratings are simulated with static data and client-side state. No real transactions occur. A separate `django-api` branch wires the same frontend to a PostgreSQL-backed Django REST API.

---

## Key Features

Implemented in `src/` (routes defined in `src/App.js`):

- **Home** (`/`) — featured rooms and entry points into the product.
- **Rooms** (`/rooms`, `/room/:roomName`) — room listing and detail.
- **Restaurant** (`/foods`, `/food/:foodName`) — menu listing and food detail.
- **Cart & checkout** (`/cart`, `/checkout`) — order cart and checkout flow.
- **Favorites** (`/favorites`) — saved rooms and food items.
- **Auth** (`/login`, `/register`, `/verify`, `/forget-password`, `/change-password/:userId`) — registration, login, phone verification, password reset.
- **User dashboard** (`/dashboard`, `/update_user/:userId`) — account management.
- **Contact** (`/contact`) and **Blog** (`/blog`) pages.
- **Persisted cart** — `redux-persist` keeps food orders between sessions.

---

## Screenshots

### Home Page

![GoTrip home page](screenshots/image.png)

### Hotel Rooms

![Hotel rooms](screenshots/rooms.png)

### Restaurant & Food Menu

![Restaurant and food menu](screenshots/restaurant.png)

### Shopping Cart & Checkout

![Shopping cart and checkout](screenshots/cart.png)

### User Dashboard

![User dashboard](screenshots/dashboard.png)

---

## Technology Stack

| Category | Technology |
| --- | --- |
| Framework | React 18 + Create React App (via CRACO) |
| Language | JavaScript (JSX) |
| State & Data | Redux Toolkit, `react-redux`, `redux-persist` |
| Routing | React Router DOM |
| Styling | Tailwind CSS 3, Material-UI, styled-components, tw-elements |
| Forms & Dates | Formik, React Calendar, react-datepicker, react-date-range, date-fns |
| UI Extras | React Icons, react-responsive-carousel, SweetAlert2, Syncfusion calendars |
| Tooling | CRACO, react-scripts, PostCSS, Tailwind |
| Deployment | Static build (Cloudflare Workers demo) |

The full dependency list is in `package.json`.

---

## Architecture & Technical Decisions

```
src/
  App.js                # Routes + top-level composition (BrowserRouter)
  index.js              # Store + PersistGate + providers bootstrap
  redux/
    store.js            # RTK store with persisted foodOrders slice
    foodOrderSlice.js   # Cart/order state (persisted)
    services/           # RTK Query-style services (rooms, foods, orders, auth, blog, hotel)
  pages/                # Route-level screens (rooms, foods, hotel, blog, userPnael)
  components/           # Shared UI (headers, cards, auth forms, advertising)
  content/              # Bundled JSON data (rooms, foods, hotel, blog)
  helpers/              # useStaticData (useStaticQuery/useStaticMutation) + data
scripts/                # export-neon.js helper
```

**Data flow** — `helpers/useStaticData.js` provides `useStaticQuery`/`useStaticMutation` hooks that read bundled JSON, so the UI works offline. The `redux/services/*` modules mirror a real API shape and are the seam where a live backend plugs in.

**State** — Redux Toolkit store with a persisted `foodOrders` slice (`redux-persist` + `PersistGate`); user session is mirrored into `localStorage`.

**Build** — CRACO wraps CRA to adjust webpack (excludes `react-animated-heart` from source-map processing); a `postinstall` script strips that package's source maps.

---

## Getting Started

### Prerequisites
- Node.js 18+ and npm

### Install & run
```bash
git clone https://github.com/rashin-web-dev/gotrip-front.git
cd gotrip-front
npm install
cp .env.example .env.local   # optional — demo runs without env vars
npm start
```
Open http://localhost:3000.

### Environment
The `master` demo needs no environment variables. If you connect a backend, set `REACT_APP_API_BASE_URL` (see `.env.example`).

### Scripts (from package.json)
```bash
npm start    # CRACO dev server
npm run build  # Production build (craco build)
npm test     # Test runner (craco test)
```

---

## Project Structure

```
gotrip-front/
├─ src/
│  ├─ App.js            # Routes
│  ├─ redux/            # Store, slice, services
│  ├─ pages/            # Screens by domain
│  ├─ components/       # Shared UI
│  ├─ content/          # Static JSON data
│  └─ helpers/          # Static data hooks
├─ scripts/
├─ public/
├─ craco.config.js
└─ package.json
```

---

## Engineering Highlights

- **Backend-agnostic demo** — a static data hook layer lets the full product run without a server, while the service structure is ready for a real API.
- **Persisted cart** — `redux-persist` keeps order state across reloads with a clean `PersistGate` bootstrap.
- **Custom build config** — CRACO + a targeted webpack rule and `postinstall` step to tame a dependency's source maps.
- **Reusable domain components** — rooms, foods, carts, favorites, and dashboards share a consistent component architecture.

---

## Challenges & Learnings

### Technical Challenges

- **Backend-Agnostic Architecture**: Designed a static data layer using `useStaticQuery` and `useStaticMutation` to keep the application functional without requiring a running backend.
- **State Persistence**: Implemented Redux Toolkit with `redux-persist` to preserve food-order cart data across browser reloads.
- **API Integration Structure**: Organized API service modules around application domains, creating a clear separation between frontend data consumption and backend integration.
- **Custom Build Configuration**: Used CRACO to customize the webpack configuration and address source-map processing issues caused by a third-party dependency.

### Product Decisions

- Designed a unified experience for hotel room browsing and restaurant food ordering.
- Organized the application around separate user journeys for rooms, food, cart, checkout, and account management.
- Used persistent cart state to improve continuity during the food-ordering experience.
- Kept the demo independent of a live backend to make the application easier to run and evaluate.

---

## Results

- Developed a multi-domain hospitality booking MVP covering hotel rooms and restaurant ordering.
- Implemented responsive interfaces for browsing rooms, exploring food menus, and managing favorites.
- Created a persistent food-order cart using Redux Toolkit and Redux Persist.
- Structured the frontend to support both static demo data and future backend integration.
- Delivered a working application with authentication, checkout, and dashboard flows using simulated demo data.

---

## Future Improvements

- Integrate the Django REST API with the production frontend.
- Implement real booking and payment processing.
- Introduce server-side validation and secure authentication flows.
- Add booking history and more comprehensive user dashboard features.
- Improve automated test coverage for critical user journeys.

---

## Author & Contact

**Rashin Latify** — Full-Stack Product & MVP Developer

- GitHub: https://github.com/rashin-web-dev
- Portfolio: https://www.rashin-web-dev.com
- Live Demo: https://gotrip-front.latifyrashin.workers.dev/
- Repository: https://github.com/rashin-web-dev/gotrip-front

---

<div align="center"><sub>Built by <b>Rashin Web Dev</b></sub></div>