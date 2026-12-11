# Web Analytics Portfolio — Editing Guide

## Main files
- `index.html` — homepage content and layout
- `services.html` — service descriptions
- `expertise.html` — skills and expertise
- `process.html` — workflow/process section
- `about.html` — about section
- `contact.html` — contact information and form layout
- `style.css` — colors, typography, spacing, responsive layout and visual design
- `script.js` — navigation, theme toggle, reveal effects and page interactions
- `background3d.js` — Three.js animated background and floating analytics icons

## Editing tips
1. Open the extracted folder in VS Code.
2. Edit text in the relevant HTML page.
3. Edit colors and spacing in `style.css`; CSS rules and declarations have been expanded onto separate lines.
4. Edit animation behavior in `background3d.js`.
5. Keep all files in the same folder structure so relative links continue to work.
6. Before publishing, replace demo content with truthful project details and real contact links.

The HTML pages have been formatted into readable multi-line markup. JavaScript has been kept functionally unchanged and lightly line-broken for readability.


## Background rotation behavior
- The 3D analytics background stays still when the page is idle.
- It rotates only in response to page scrolling.
- In `background3d.js`, `Math.PI * 2` controls the Y-axis rotation across the full page scroll.


## Page color themes
- Home: original teal + blue
- About: violet / purple
- Services: amber / orange
- Expertise: purple / pink
- Projects: blue / violet
- Process: green / mint
- Contact: rose / warm orange

Each page has its own `data-page` value on the `<body>`. Color variables are in `style.css`, so you can adjust each page independently. Light mode also has matching accessible accent colors.


## Gallery page
- The photo gallery is available at `gallery.html`.
- Add images to `photos/` named `1 (1).jpg` through `1 (70).jpg`.
- `process.html` and `expertise.html` have been removed from this version.
