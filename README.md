# Fravion Studio — refreshed React website

A new, separate version of the Fravion web-development service website. Built with React + Vite, React Router, Lucide icons, and custom CSS.

## Run locally

1. Install Node.js (LTS).
2. Extract this project and open the `Fravion-Studio` folder in VS Code.
3. Open the VS Code terminal and run:
   ```bash
   npm install
   npm run dev
   ```
4. Open the local Vite URL shown in your terminal.

## Build / preview
```bash
npm run build
npm run preview
```

## Routes
- `/` — Conversion-focused homepage
- `/work` — Portfolio list and category filtering
- `/work/threadline`, `/work/barber`, `/work/music-store` — Project detail views
- `/services` — Packages, optional extras, maintenance information and FAQs
- `/contact` — Enquiry form that composes the details into a WhatsApp message

## Important implementation notes
- Pricing ranges are retained from the supplied project. Final quotes depend on scope.
- The portfolio previews are CSS-made illustrative mockups, not client screenshots. Each project is clearly labelled as a concept/demo.
- The enquiry form validates required fields, then opens WhatsApp with the message prefilled. The user must review and press Send. The website does not store or transmit form data itself.
- WhatsApp, phone, and email details are carried over from the existing Fravion project and are centralized in `src/data.js`.
- Maintenance service pricing has not been set; the page intentionally avoids inventing monthly rates.
- The sitemap and robots file use `https://fravion.co.za` as the assumed canonical domain. Update this if your production domain differs.
- Open Graph tags are basic shared defaults. Add a hosted social preview image and analytics/Search Console after the live domain is finalized.

## Structure
```
src/
  components/   Header/footer, project visual and project card
  pages/       Home, Work, Services and Contact
  data.js      Contact details, package pricing, project data and FAQs
  App.jsx      Routes
  main.jsx     React entry
  styles.css  Design system and responsive styles
public/       Favicon, robots.txt, sitemap.xml
```
