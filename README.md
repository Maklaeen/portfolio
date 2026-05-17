# Mark Glean Portfolio

A responsive personal portfolio website built with plain HTML, CSS, and JavaScript.

## Files

- `index.html` - page structure and content
- `style.css` - layout, theme, responsiveness, and animations
- `script.js` - navigation state, typing effect, scroll reveal, and UI interactions

## Features

- Dark, minimal visual design
- Sticky navigation with section links
- Smooth scrolling
- Animated hero section with typing effect
- Scroll reveal transitions
- Project cards and skill progress bars
- Contact form UI and back-to-top button
- Download CV button that exports a text CV placeholder

## Usage

Open `index.html` in a browser.

## Notes

- Replace the placeholder email, GitHub, and LinkedIn values with real profile links.
- The CV download currently generates a text file placeholder; swap it with a real PDF link when available.
 
## Backend (optional) — Gmail SMTP contact

To enable sending messages from the contact form, run the included Node.js example backend which uses Gmail SMTP (app password recommended).

1. Create a `.env` file based on `.env.example` and set `EMAIL_USER`, `EMAIL_PASS`, and `EMAIL_TO`.
2. Install dependencies and start the server:

```bash
npm init -y
npm install express nodemailer dotenv cors
node server.js
```

The frontend will POST to `/send` by default. If you serve the static site from a different origin, configure a proxy or update the fetch URL in `script.js`.

Security note: Do not commit real credentials. For production use OAuth2 or a dedicated transactional email service.

## Replacing the hero profile

The hero uses a placeholder image. Replace the `src` on the `.profile-cutout` image in `index.html` with your cutout PNG/SVG for the best visual result.