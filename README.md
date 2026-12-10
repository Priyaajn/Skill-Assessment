# SkillKwiz Website – Updated Project

This is the complete Next.js project with the requested website fixes applied.

## Run locally

Requirements: Node.js 20.9 or newer and npm.

```bash
npm ci
npm run dev
```

Open http://localhost:3000.

For a production build:

```bash
npm run build
npm start
```

## Changes included

- Reworked the fixed responsive navigation so the SkillKwiz logo mark and wordmark are visible on desktop and mobile.
- Rebuilt the home hero section to avoid the previous overlapping call-centre image layout.
- Replaced the text-only carousel with a four-slide image carousel using the four existing images in `public/images/homepage/Carousel/`.
- Improved the authenticated-skills image layout so all four images remain visible at common screen sizes.
- Reworked the Why Choose cards to keep the animated GIFs and card content visible and responsive.
- Reworked the client testimonial carousel.
- Replaced the previous assessment-library illustration/login mockup with a lighter responsive section and Sign In / Sign Up modes.
- Added a front-end demo signup mode to the services login form.
- Updated the success message to display as a visible modal popup.
- Updated the About page hero CTA and video controls/poster configuration.
- Added sample downloadable resources and a sample candidate report PDF.
- Connected the candidate “View Report” action to the sample PDF download.
- Fixed two existing references to image files that were not present in the original ZIP.
- Added global motion utilities and reduced-motion accessibility handling.

## Demo-only behavior

The original project does not include a backend authentication or account-creation API. The new sign-up and sign-in forms are front-end demonstrations only; they do not create accounts, authenticate users, or transmit/store credentials.

The downloadable guide, resource and candidate report are sample files created for demonstrating the download actions. They are not real candidate records.

## Main files changed

- `app/page.tsx`
- `app/layout.tsx`
- `app/about/page.tsx`
- `app/blog/page.tsx`
- `app/services/page.tsx`
- `app/globals.css`
- `components/site-header.tsx`
- `components/banner.tsx`
- `components/letter-carousel.tsx`
- `components/authenticate-skills-section.tsx`
- `components/why-choose-section.tsx`
- `components/testimonials-section.tsx`
- `components/login-section.tsx`
- `components/login-form.tsx`
- `components/success-message.tsx`
- `components/employer-candidate-list.tsx`
- `components/employer-profile.tsx`
- `components/schedule-assessment.tsx`
- `public/downloads/` (new sample download files)

## Validation

- All TS/TSX source files passed a syntax transpilation check.
- All literal local image, video and download references were checked against files in `public/`.
- Both MP4 files were inspected and contain readable media streams.
- A full Next.js production build was not run in this environment because npm could not reach the package registry to install dependencies. Run `npm ci` and `npm run build` on a machine with internet access before deployment.
