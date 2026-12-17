# Reference Motion Audit — Veloce Web Studio

Reference inspected: https://www.patricktischendorf.de/ and its `/work`, `/webdesign-entwicklung`, and `/blog` pages. This audit records only behavior or implementation hooks that were observable through the fetched public markup. It does not claim access to private source code, exact GSAP timelines, or device lab recordings. No brand copy, artwork, or source code was reused.

| Reference element | Observed behavior / evidence | Original Veloce implementation |
| --- | --- | --- |
| Navigation | Menu control exposes `aria-expanded`, “open” and “close” labels, a plus sign, and `data-duration="400"` with ease metadata. | Fixed header, accessible menu button, label state change, plus-to-close rotation, full-screen clip-path open/close, staggered link masks, Escape handling, focus trap, body scroll lock, active route states. |
| Hero | Large editorial heading and image-led composition were visible. Exact timeline values were not verifiable from static markup. | Original three-line masked headline entrance, delayed description and CTAs, image entrance. A scroll-driven arched-image-to-full-bleed scene is an original composition, not claimed as a copied reference effect. |
| Typography | Large headings, numbered content and editorial hierarchy were visible. Word/line split mechanics could not be verified. | Restrained word-mask reveals for major headings and line masks in the home hero; normal readable HTML remains available to assistive technology. |
| Images | Responsive WebP `srcset`/`sizes`, lazy loading and large project media were present. | Local original JPEG masters delivered by Next Image as AVIF/WebP with responsive `srcset`, explicit dimensions, descriptive alt text, priority only for lead media and lazy loading below the fold. |
| Project cards | Public markup contains `data-follower-wrap`, `data-follower-item`, `data-follower-cursor`, and “Projekt ansehen”; project links wrap large images. | Masked media entrances, gentle image scale on hover, arrow rotation, spring-smoothed local “View case study” follower on fine pointers only, no cursor replacement and no hidden actions on touch. |
| Services | Numbered 01–03 service content on home and service page; six-step timeline has `data-step-timeline-init` and activation metadata. | Ten numbered service entries with expandible deliverables and unique line diagrams; six process entries with staggered viewport entrances while all content remains readable. |
| Scroll effects | Timeline activation hooks and large media compositions indicate scroll-triggered behavior. Exact scrub distances/easing were not verifiable. | Intersection-based transforms/opacity for section entrances, one purposeful scroll-scrubbed home hero, and reading progress on articles. Lenis affects wheel smoothing only and is disabled for reduced motion. |
| Buttons | Text links, project links and enquiry actions were present; magnetic behavior could not be verified. | Consistent background/border transitions, animated arrow translation and rotation. No unverified magnetic behavior or custom global cursor. |
| Blog list/grid | Blog wrapper exposes `data-list-grid-view="list"`, `data-list-grid-init`, and fade attributes on metadata. | Functional List/Grid buttons with `aria-pressed`, Framer Motion layout transitions, category filtering, result announcements and localStorage view preference. |
| Testimonials | Reference has a testimonial slider/content section. | Veloce uses “What We Believe” because no genuine customer testimonials were supplied. No quotations, ratings or customer names were invented. |
| Page transitions | `data-barba="container"` confirms Barba page-container behavior; exact leave/enter animation could not be inspected from static output. | Lightweight Next.js template entrance transform/opacity. Native App Router links preserve deep links and browser history; no blocking transition delay or fake loader. |
| Footer | Reference includes direct contact and enquiry content. | Original large-wordmark footer with verified navigation, email, phone, WhatsApp, Pune location and legal links; no invented social URLs. |
| Contact | Reference exposes validated form labels and status text in public markup. | Original validated project form with loading, field errors, database persistence, conditional SMTP delivery, honest email-app and WhatsApp fallbacks. |

## Motion constraints

- Easing and durations are centralized around a consistent editorial ease.
- Transform, opacity and clip-path are preferred over layout animation; list/grid layout animation is limited to the Insights collection.
- The custom follower is never enabled for coarse pointers.
- `prefers-reduced-motion` removes scrubbing, smoothing, nonessential reveals and progress motion while preserving all reading and actions.
- Keyboard focus, skip navigation, semantic links, native details and form controls remain usable independently of animation.
