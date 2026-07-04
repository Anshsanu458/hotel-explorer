# Ratna Stays — Hotel Explorer

A React + Vite front end for the [Demo Hotels API](https://demohotelsapi.pythonanywhere.com/), built as a final assignment project. Search and filter 500 hotels across 12 Indian cities, browse a photo gallery for each stay, and "book" a room.

## Features

- Live search by hotel name or city (debounced, hits the API's `search` param)
- City filter strip, price range filter, minimum rating filter, and sorting (price / rating)
- Responsive card grid with loading skeletons, empty state, and error state with retry
- Hotel detail modal with a photo gallery, description, and a mock booking flow with a confirmation toast
- Fully responsive layout, keyboard-accessible (Escape closes the modal, visible focus rings)

## Tech stack

- React 18 + Vite
- Plain CSS (no framework) — design tokens defined in `src/index.css`
- No external UI libraries — components are hand-built in `src/components`

## Getting started

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually `http://localhost:5173`).

To build for production:

```bash
npm run build
npm run preview
```

## Project structure

```
hotel-explorer/
├── index.html
├── package.json
├── vite.config.js
├── src/
│   ├── main.jsx           # React entry point
│   ├── App.jsx             # App state, data fetching, layout
│   ├── App.css              # Design system + component styles
│   ├── index.css            # Reset + CSS variables
│   ├── api.js                # Fetch helpers for the Hotels API
│   ├── utils.js               # Formatting + small helpers
│   └── components/
│       ├── Navbar.jsx
│       ├── Hero.jsx
│       ├── CityChips.jsx
│       ├── Filters.jsx
│       ├── HotelGrid.jsx
│       ├── HotelCard.jsx
│       ├── SkeletonCard.jsx
│       ├── HotelModal.jsx
│       ├── StarRating.jsx
│       └── Toast.jsx
```

## API used

Base URL: `https://demohotelsapi.pythonanywhere.com/hotels/`

Query params used by this app: `search`, `location`, `min_price`, `max_price`, `min_rating`, `order_by`, `limit`.

## Pushing to GitHub

```bash
git init
git add .
git commit -m "Hotel explorer project"
git branch -M main
git remote add origin <your-repo-url>
git push -u origin main
```
