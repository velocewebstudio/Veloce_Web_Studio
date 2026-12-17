# Veloce Web Studio

A complete, original website for a two-person web design and development studio in Pune, Maharashtra, India. Built with Next.js App Router, React, TypeScript, Framer Motion, Lenis, PostgreSQL and Drizzle ORM.

## Included

- Home with a full-viewport desktop scroll scene, introduction, three concept projects, services, studio principles, beliefs, insights and project CTA.
- Services with ten detailed offerings, useful deliverables, six process steps and FAQs.
- Work index and three statically generated concept case studies with correct external demo links.
- About with both verified founders and no fabricated portraits, qualifications or history.
- Insights with five original articles, category filters, animated list/grid switching, article pages, related links and reading progress.
- Contact with server/client validation, throttling, PostgreSQL storage, conditional SMTP delivery and honest email-app/WhatsApp fallbacks.
- Reviewable Privacy Policy and Terms drafts.
- Custom 404, permanent legacy-route redirects, XML sitemap, robots, manifest, icons and dynamic unique social images.
- Organization, LocalBusiness/ProfessionalService, Breadcrumb, ItemList, CreativeWork and Article JSON-LD using visible verified information.
- Responsive layouts, keyboard navigation, focus management, skip link, reduced-motion alternatives and local font assets.

See `MOTION_AUDIT.md` for the evidence-based reference audit and `SEO_REPORT.md` for the production SEO checklist and remaining external verification.

## Local setup

1. Install dependencies: `npm install`.
2. Copy `.env.example` values into the environment and provide a real `DATABASE_URL`.
3. Apply the database schema: `npx drizzle-kit push`.
4. Run development: `npm run dev`.
5. Validate before release:
   - `npx next typegen`
   - `npm exec tsc -- --noEmit --pretty false`
   - `npm run build`

## Contact email configuration

The enquiry route always attempts to save a valid submission to the private `project_inquiries` table. Automatic email delivery occurs only when all four required SMTP values exist:

- `SMTP_HOST`
- `SMTP_PORT`
- `SMTP_USER`
- `SMTP_PASS`

`SMTP_FROM` and `CONTACT_TO` are optional and default to the SMTP user and `velocewebstudio7@gmail.com` respectively. For Gmail, use a genuine app password from the account's security settings, not the normal account password. Credentials are read only in the Node.js route handler and are never exposed to browser code.

Without SMTP, or if storage/delivery fails, the UI does not show “message sent.” It preserves the user's entries and provides prefilled email-app and WhatsApp actions, explaining that the visitor must review and send in that external application.

## Vercel deployment

1. Import the repository into Vercel and keep the standard Next.js build settings.
2. Add a production PostgreSQL database and set `DATABASE_URL` for Production (and Preview if desired).
3. Apply `project_inquiries` to that production database using Drizzle Kit from an authorized environment.
4. Add SMTP values and test a real enquiry end to end. Confirm the database `delivery_status` becomes `sent` and the message reaches the studio inbox.
5. Add `GOOGLE_SITE_VERIFICATION` only after creating the real property in Google Search Console and copying its actual meta-tag content token.
6. Deploy to the canonical host `https://velocewebstudio.vercel.app/` and ensure Vercel serves HTTPS. Keep this host as the primary canonical domain if other domains are attached.
7. In Search Console, inspect the homepage, submit `https://velocewebstudio.vercel.app/sitemap.xml`, and monitor Page indexing and Core Web Vitals. Submission does not guarantee indexing.
8. Run the post-deployment Lighthouse, crawler, structured-data, mobile and real-device checks listed in `SEO_REPORT.md`; record actual results rather than assuming scores.

## Content and legal maintenance

- The three portfolio entries are deliberately labeled self-initiated concepts. Do not add client outcomes without evidence.
- Article dates are publication years because exact editorial publication dates were not supplied. Add an exact date only when the real publishing record is available.
- Insights is published and visible in navigation because five complete articles exist.
- The legal pages are explicit review drafts. Have the owner and a qualified legal professional approve final wording, retention periods and jurisdiction-specific clauses before representing them as final.
- When adding a page, also update its unique metadata, social-image label, internal links and `src/app/sitemap.ts`.
