# Web Analytics Portfolio — Multi-page starter

## Pages
- `index.html` — Home
- `services.html` — Services
- `expertise.html` — Expertise and editable skill snapshot
- `process.html` — Workflow and QA checklist
- `about.html` — About and working principles
- `contact.html` — Contact form that prepares an email draft

## Features
- Full-screen fixed Three.js analytics globe background on every page
- 360° rotation influenced by scroll position, plus subtle mouse-parallax and orbital movement
- Light/dark mode toggle saved in local storage
- Shared navigation with active-page state and mobile menu
- Reveal-on-scroll animations and project category filters
- Responsive layouts and reduced-motion preference support

## Run it
Open `index.html` in a browser. For best results, use VS Code Live Server or another local static server. Internet is needed for the Three.js and Google Fonts CDN resources.

## Customize before publishing
1. Replace `Sabbir` / `SABBIR` if needed in the HTML files.
2. Update skill snapshot and percentages in `expertise.html` to match your real ability.
3. Replace practice case studies with your own work and screenshots. Demo/synthetic data is clearly labelled; keep it labelled unless replaced by verified results.
4. In `contact.html`, replace `mdsabbirhosain2003@gmail.com` in both the form's `data-email` and contact link with your real email. Add real LinkedIn and GitHub URLs.
5. Add your own screenshots under `assets/` and reference them from the relevant project card.
6. The 3D scene is in `background3d.js`; edit its `labels` array to add/remove analytics terms.
7. Colors and light/dark theme tokens are at the top of `style.css`.

## Important
This is a static front-end starter. The contact form opens the visitor's email application; it does not store or send submissions to a server. The 3D background loads Three.js from a CDN, so it requires internet access.


## Gallery page
- The photo gallery is available at `gallery.html`.
- Add images to `photos/` named `1 (1).jpg` through `1 (70).jpg`.
- `process.html` and `expertise.html` have been removed from this version.

## Interactive showcase additions
- Home page: illustrative analytics dashboard with 7/30/90-day demo metric switching.
- Home page: selectable tracking journey showing event capture, GTM, routing, platform delivery, and QA.
- About page: interactive analytics control-room concept with four selectable modules.
- All displayed dashboard figures and tracking examples are synthetic demonstration content, not live client data.

The dashboard and interactive sections use local HTML/CSS/JavaScript. The existing Three.js background remains in place. No analytics account or client data connection is configured.


Latest update: restored the compact S. navigation logo across all pages; enlarged the Home hero S/A emblem and renamed it Analytics Engine; replaced footer navigation links with a 3D-styled email link to mdsabbirhosain2003@gmail.com.
