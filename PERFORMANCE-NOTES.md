# Interactive 3D portfolio notes

- The page-specific 3D emblems and mini control rooms use CSS only. They do not create additional WebGL renderers or load new JavaScript libraries.
- The existing Three.js background is reused. Its pixel-ratio cap and star count were reduced, and rendering pauses while the tab is hidden.
- The dashboards and control-room panels are illustrative UI interactions; they are not connected to live GA4, GTM, Meta, or server-side accounts.
- For real production performance, optimize uploaded gallery photos (WebP/AVIF, sensible dimensions, compressed files) and test on low-end Android devices.
- Ten concurrent visitors do not create a special server-side burden from these static CSS interactions; each visitor's browser renders its own page. Hosting bandwidth and image sizes are the main shared constraints.
