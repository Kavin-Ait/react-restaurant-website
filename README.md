# Copper & Clove: React Restaurant Website

A responsive single-page website for a restaurant, built with React and Vite.

## Tech Stack

React 18, Vite 5, CSS, Google Fonts (Fraunces, Manrope)

## Sections

| Component | Content |
|---|---|
| `Nav` | Links to each section, with a toggle menu on small screens |
| `Hero` | Headline, introduction and call-to-action buttons |
| `Menu` | Three-course menu with prices |
| `Story` | Three short blocks about the kitchen |
| `Gallery` | Labelled placeholder tiles |
| `Reserve` | Booking form: name, email, date, guests (1 to 6) |
| `Footer` | Address and current year |

## Project Structure

```
react-restaurant-website-template/
├── index.html
├── vite.config.js
├── package.json
└── src/
    ├── main.jsx
    ├── App.jsx      # all sections
    ├── App.css
    └── index.css
```

## Run

```bash
cd react-restaurant-website-template
npm install
npm run dev       # development server
npm run build     # production build in dist/
npm run preview   # preview the build
```

## How It Works

1. `main.jsx` renders `App`.
2. `App` renders the sections in order.
3. Menu and gallery content come from arrays in `App.jsx`.
4. Submitting the form shows a confirmation message. No data is sent or stored.

## Customising

Edit `menuCourses` and `gallery` in `App.jsx`, and the styles in `App.css`.

## Deployment

The `dist/` folder is static and can be served by Nginx or any static host.

## Future Improvements

- Connect the booking form to a backend.
- Add real gallery images.
