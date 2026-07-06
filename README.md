# Meridian Dental Studio — Dental Clinic Website

A complete, production-ready website for a fictional premium dental clinic in Mumbai, built with React 18, Vite, Tailwind CSS, Framer Motion, React Router and Lucide icons.

## Tech Stack

- **React 18** + **Vite** — fast dev/build tooling
- **Tailwind CSS** — utility-first styling with a custom teal / charcoal clinical theme
- **Framer Motion** — scroll, fade, slide, scale and hover animations throughout
- **React Router v6** — client-side routing with page transitions
- **Lucide React** — icon set

## Getting Started

```bash
npm install
npm run dev
```

Open the local URL Vite prints (usually `http://localhost:5173`).

## Build for Production

```bash
npm run build
npm run preview   # preview the production build locally
```

## Project Structure

```
src/
  assets/          # static assets
  components/      # reusable UI components (Navbar, Footer, TreatmentCard, DentistCard, etc.)
  data/            # static content: treatments, dentists, testimonials, awards, timeline, gallery
  hooks/           # custom hooks (scroll position, animated count-up)
  pages/           # route-level pages (Home, Treatments, About, Appointment, Gallery, Contact, 404)
  App.jsx          # route definitions & layout shell
  main.jsx         # app entry point
  index.css        # Tailwind directives + design system utility classes
```

## Pages

| Route          | Description                                                            |
|-----------------|--------------------------------------------------------------------------|
| `/`             | Home — hero, stats, featured treatments, founder spotlight, dentist team, awards, testimonials, Instagram, newsletter |
| `/treatments`   | Full treatment menu with search bar and category filters, priced in ₹    |
| `/about`        | Clinic story, philosophy, founder, dentist team, clinic gallery, timeline, awards |
| `/appointment`  | Validated appointment booking form (treatment, dentist, date, time) — no backend needed |
| `/gallery`      | Filterable image gallery with lightbox                                   |
| `/contact`      | Clinic info, hours, map placeholder, WhatsApp button, contact form       |
| `*`             | Custom 404 page                                                          |

## Notes

- All imagery is sourced from royalty-free Unsplash URLs — swap these for your own photography before going live.
- Prices are shown in Indian Rupees (₹) using `en-IN` locale formatting.
- Forms (Appointment, Contact, Newsletter) are fully validated client-side and simulate submission with a success state; wire them up to a backend or a service like EmailJS/Formspree for production use.
- The WhatsApp button and contact details use a placeholder `+91` number and Mumbai address — update with your real clinic details.
- The Practo link throughout the site is a placeholder — replace with your clinic's actual Practo listing URL.
- Update the map section in `Contact.jsx` with a real embedded map once you have an API key or embed URL.
- SEO meta tags (title, description, Open Graph, Twitter card) are set in `index.html`.
- This is a template for a fictional clinic; treatment descriptions are for demonstration purposes only and are not medical advice.
