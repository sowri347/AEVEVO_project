# MediCare – Healthcare Landing Page

This project is a responsive healthcare landing page built as part of a frontend developer assessment. I used React, Vite, Tailwind CSS, and Framer Motion to recreate the given design as closely as possible.

While building this project, I focused on creating a responsive layout, writing reusable components, adding smooth animations, and making the application accessible and easy to maintain.

### Live Demo
https://aevevo-project.vercel.app

### GitHub Repository
https://github.com/sowri347/AEVEVO_project

---

## Features

- Pixel-perfect UI based on the provided design
- Responsive layout for desktop, tablet, and mobile devices
- Dark and Light mode with theme persistence
- Smooth animations using Framer Motion
- Sticky navigation with smooth scrolling
- Hover effects for buttons and cards
- Reusable React components
- Semantic HTML and accessibility support
- Optimized for better performance

---

## Tech Stack

- React 19
- Vite
- Tailwind CSS v4
- Framer Motion
- React Icons

---

## Project Structure

```text
AEVEVO/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   ├── context/
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

---

## Getting Started

Install the dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open your browser and visit:

```
http://localhost:5173
```

To create a production build:

```bash
npm run build
```

To preview the production build:

```bash
npm run preview
```

---

## Deployment

The project can be deployed using platforms like **Vercel** or **Netlify**.

---

## Project Sections

The landing page includes:

- Navbar
- Hero Section
- Company Logos
- Benefits
- Doctors
- Medical Features
- Call to Action
- Footer

---

## My Approach

I started by breaking the design into smaller React components so each section could be developed separately. This made the code easier to organize and reuse.

For styling, I used Tailwind CSS because it helped me build the layout quickly while keeping the design consistent across different screen sizes.

I used Framer Motion to add smooth animations such as section reveals, hover effects, and button interactions. The animations are simple and improve the overall user experience.

Dark mode is implemented using React Context API, and the selected theme is stored in localStorage so the user's preference is remembered after refreshing the page.

I also focused on accessibility by using semantic HTML elements, adding meaningful labels where needed, and making sure the application can be used with keyboard navigation.

Finally, I optimized the project for performance by reducing unnecessary renders, optimizing images, and keeping the code clean and easy to maintain.

---

## Lighthouse

The application achieved the following Lighthouse scores:

| Category | Score |
|----------|------:|
| Performance | 93 |
| Accessibility | 96 |
| Best Practices | 100 |
| SEO | 92 |

---

## Author

**Sowrirajan M**
