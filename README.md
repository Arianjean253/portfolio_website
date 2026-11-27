# Arian Jean Astorga — Portfolio

A personal portfolio for Arian Jean Astorga, a BSIT student at West Visayas State
University. The site is built entirely with **HTML5, CSS3, and vanilla
JavaScript (ES6+)** — no frameworks, no TypeScript, no package manager, and no
build step.

## Project Structure

```
arian_portfolio/
├── index.html          # All page markup (header, hero, about, skills, projects, contact, footer)
├── css/
│   └── style.css       # Design tokens, layout, components, responsive rules
├── js/
│   └── script.js       # Navigation, scroll effects, form validation, image fallbacks
├── assets/
│   └── images/         # Portrait and project photography
└── README.md
```

## Running the Site

No installation or build process is required.

**Option 1 — Open directly**

Double-click `index.html`, or drag it into any modern browser.

**Option 2 — VS Code Live Server**

1. Open the project folder in VS Code.
2. Install the **Live Server** extension if you do not have it.
3. Right-click `index.html` and choose **Open with Live Server**.

**Option 3 — Local PHP server (XAMPP)**

From the project folder, run:

```bash
php -S localhost:8000
```

Then visit <http://localhost:8000>.

## Features

- Floating, blurred pill navigation with a three-zone layout.
- Soft-pink editorial palette with Fraunces display type and Inter body text.
- Mobile hamburger drawer with Escape-to-close and automatic close on resize.
- Scroll-spy navigation highlighting the section currently in view.
- Gentle scale-in reveal animations using `IntersectionObserver`.
- Graceful image fallbacks: if a photo is missing, an initials/label placeholder
  appears instead of a broken image icon.
- Client-side contact form validation with accessible inline errors, focus
  management, and a polite live-region status message.
- Fully responsive layouts for mobile, tablet, and desktop.
- Keyboard-accessible skip link, visible focus rings, and support for
  `prefers-reduced-motion`.

## Contact Form

The form is intentionally front-end only. It validates the name, email address,
and message, then confirms that the message is ready to send to
`arianjean.astorga@wvsu.edu.ph`. No data leaves the browser. To enable real
delivery, point the form at a backend endpoint or replace the submit handler
with a `mailto:` flow.

## Customization

- **Colors, fonts, spacing:** edit the custom properties in the `:root` block at
  the top of `css/style.css`.
- **Content:** edit the relevant section in `index.html`.
- **Images:** replace files in `assets/images/` and update the matching `src`
  attributes. Keep the existing `width`/`height` attributes to avoid layout
  shift.
- **Interactions:** all behavior lives in `js/script.js` inside a single IIFE.

## Browser Support

Modern versions of Chrome, Edge, Firefox, and Safari. The site degrades
gracefully when `IntersectionObserver` or smooth scrolling is unavailable.
