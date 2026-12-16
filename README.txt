VELOCE WEB STUDIO — REBUILT STATIC WEBSITE

DEPLOYMENT
- Static HTML/CSS/JS. No build command or framework required.
- Vercel: Framework Preset Other; Build Command blank; Output Directory blank or default; Root Directory ./
- Upload all files and folders, including assets/.

FILES
- index.html, about.html, services.html, work.html, contact.html
- styles.css, app.js, veloce-logo.svg, favicon.svg
- assets/: original local SVG hero, workspace and project concept previews, social sharing image
- robots.txt, sitemap.xml, llms.txt, vercel.json, 404.html

VERIFIED CHANGES IN THIS BUILD
- Corrected the logo reference by placing the logo at /veloce-logo.svg, matching the repository's actual root-level logo location.
- Removed the Blendy-inspired flavour slider and its autoplay JavaScript/CSS.
- Removed homepage and work-page live iframes from initial rendering; retained the three verified demo destination URLs as direct links. Local concept-preview illustrations are labelled as illustrative, not screenshots.
- Removed third-party image proxy URLs and external avatar dependencies from the pages.
- Replaced oversized WebGL texture loading with a small local SVG hero illustration.
- Added unique page titles, descriptions, canonical URLs, Open Graph tags, X/Twitter cards and JSON-LD Organization/WebSite/Breadcrumb markup.
- Added robots.txt, sitemap.xml, llms.txt, favicon, 404 page and Vercel redirect for /index.html.
- Added a usable WhatsApp enquiry flow. The form opens a pre-filled WhatsApp message; it does not store or send data to a server.
- Added responsive navigation, keyboard escape close, visible focus styles and reduced-motion support.
- Added lightweight local SVG assets and a generated social preview image.

STILL REQUIRES ACCOUNT / EXTERNAL ACTION
- [Unknown] www.velocewebstudio.vercel.app TLS certificate setup. A certificate-name mismatch must be fixed in Vercel domain configuration; static files cannot repair a TLS handshake. Keep the root hostname as the canonical site.
- [Placeholder] Google Analytics 4 measurement ID not supplied; analytics intentionally not installed.
- [Placeholder] Real social profile URLs not supplied; no social links are invented.
- [Placeholder] Custom-domain SPF/DMARC records not applicable until an owned mail domain is selected and DNS is controlled.
- [Unknown] Backlink profile cannot be created by code; build real relevant citations/links over time.
- SEO scores are third-party estimates. No 100% score or search-ranking position is guaranteed.
- The contact form uses WhatsApp as the submission channel. A server-side form or Google Forms connection needs a real endpoint and field mapping.

TESTING
- Validate local HTML, JSON-LD, sitemap XML, robots rules, asset paths, JS syntax, file references and archive integrity before deploying.
- After deploying, retest the live root domain and all five pages, robots.txt, sitemap.xml, canonical URLs, certificate and mobile performance.

LOCAL BUSINESS SCHEMA NOTE
- Organization and Service structured data include the verified Pune service area and published contact methods. Google LocalBusiness rich-result markup was not fabricated because the source only provides a city-level base location, not a verified physical street address. Google's LocalBusiness rich result requires a physical PostalAddress; provide the real business address only if you operate from a customer-facing location and want this markup.
- hreflang was not added: the site currently publishes one English-language version, with no alternate regional-language URLs to map.
