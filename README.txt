VELOCE WEB STUDIO — PORTFOLIO WEBSITE
=====================================

FILES
- index.html     Homepage (interactive WebGL torn-sky hero + services + live work previews + creative direction showcase + Blendy-inspired slider)
- about.html     Two-founder story
- services.html  Services, delivery process and FAQs
- work.html      Live demo portfolio and project descriptions
- contact.html   Project enquiry form prepared for Google Forms connection
- styles.css     Shared responsive design system
- app.js         Shared interactions, reveals, slider and WebGL shader

HOW TO PREVIEW
1. Extract the ZIP.
2. Keep all files in the same folder.
3. Open index.html in Chrome or Edge. For the WebGL canvas and cross-origin media, a local server is recommended (VS Code Live Server is an easy option).
4. Use the navigation to open About, Services, Our Work and Contact.

CREATIVE REFERENCES ADAPTED
- Sky Tear: used as the homepage hero. A hand-written WebGL fragment shader composites the cloud image, old-master portrait and painted hand, with a noisy torn opening, fibre edge, cursor-following tear and subtle parallax/grain. It has a plain sky fallback if WebGL or texture loading fails.
- Blendy slider: redesigned as a Veloce process showcase (Design / Build / Launch / Grow), retaining the oversized word, pastel colour states, floating elements, bottom controls, swipe support and panel-wipe transitions. The smoothie brand and its product imagery are not copied into the agency site.
- Velia creative-direction reference (the supplied Pasted text (2).txt): adapted into the warm editorial creative-direction section, glassmorphism AI conversation/output panel, cinematic background treatment, staggered reveals and production-direction language. Fictional Velia product claims and its exact product copy are not presented as Veloce facts.

IMPORTANT BEFORE PUBLIC LAUNCH
- Contact details currently use the details supplied earlier: velocewebstudio@gmail.com and +91 92265 44047. Confirm they are still correct.
- The contact form is designed but NOT connected to Google Forms yet. In contact.html, add the correct Google Forms endpoint to data-endpoint and map each input's name to the relevant form entry ID. Until connected, it shows an explanatory message and does not send data.
- Hosting and domain are not configured. Deploy the folder to your preferred static host; relative links are ready for the same-folder deployment.
- Portfolio project iframes load the three supplied Vercel demo URLs. Some sites may block embedding or load slowly; the direct View Live Demo links remain available.
- Remote images, fonts and videos require an internet connection. Some browsers block local-file WebGL texture loading; use a local development server for best results.
- The 2 days–1 week delivery statement is qualified by scope and content readiness. No paid-client results, testimonials, conversion statistics or fabricated project counts are claimed.
- Revision wording is limited to the agreed scope; major additions should be quoted separately.
- The demo project imagery and third-party assets should be checked for rights and replaced with licensed client assets before commercial reuse.

TECH / QUALITY NOTES
- No framework or build step; plain HTML, CSS and vanilla JavaScript.
- WebGL is optional; a static sky fallback is included.
- Responsive layouts, keyboard-friendly links/buttons, labelled navigation controls, reduced-motion support and lazy-loaded project previews are included.
- The Google Forms integration remains intentionally inactive until the user provides/creates the form endpoint.

LOGO
The navigation and footer use a clean, editable SVG recreation of the supplied Veloce Web Studio logo direction, adapted for the dark site header. Replace assets/veloce-logo.svg if you later receive the final vector logo file.
