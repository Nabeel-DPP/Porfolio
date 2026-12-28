# Asset and content checklist

The site is built from the resume and the brief. Anything not in those sources is omitted rather than invented. Drop files into the paths below, then restart the dev server or rebuild.

## Profile images

| Asset | Path | Status |
| --- | --- | --- |
| Portrait | `public/images/profile/portrait.webp` | Present, but not shown in the hero. Kept for schema/fallback use. |
| Site background video | `public/media/site-background.mp4` | Present. Scroll-scrubbed full-site background. |
| Rigged avatar | `public/models/avatar.glb` | Missing. A PNG is not a substitute. Hero portrait/3D column is removed while the video background is active. |
| Reference, front | `public/images/profile/reference-front.jpg` | Not used on the site. Optional private reference. |
| Reference, three-quarter | `public/images/profile/reference-three-quarter.jpg` | Not used on the site. Optional private reference. |

Reference files inside `public/` are reachable by URL. Store them outside `public/` if they must stay private.

## Rig requirements for `avatar.glb`

- A real skinned GLB, not a still image.
- Head bone and, if the face should look independently, left and right eye bones.
- Default names tried: `Head`, `mixamorigHead`, `head`, `Wolf3D_Head`, `LeftEye`, `RightEye`, and the Mixamo eye names. Change `content/avatar.ts` to the names printed in the dev console (`[avatar] bones`).
- Rest pose should face the camera. The viewer does not guess a turntable offset.
- Clips are ignored on purpose. Do not rely on a skeletal idle for the head.
- Keep the model and textures reasonably small. The viewer caps pixel ratio and pauses when the hero is off screen or the tab is hidden.

Desktop and mobile both show `portrait.webp`. The monogram returns only if that file is removed. A rigged `avatar.glb` replaces the photo on a fine pointer when motion is allowed.

## Resume

| Asset | Path | Status |
| --- | --- | --- |
| PDF | `public/resume/nabeel-hussain-resume.pdf` | Present. Download links are visible. |

## Screenshots

The site does not draw fake product UI. Empty folders show “Project screenshots coming soon”.

Set `displayScreenshots: false` on a project in `content/projects.ts` if the images should not be published.

### BrightSign — `public/images/projects/brightsign/`

Still empty. Placeholders show until screenshots are added.

### SaaS HRMS — `public/images/projects/hrms/`

Still empty.

### Stock management — `public/images/projects/stock-management/`

Still empty.

### Fruits and vegetables — `public/images/projects/fruits-vegetables/`

| File | Status |
| --- | --- |
| `hero.webp` | Present |
| `product-listing.webp` | Present |
| `ordering.webp` | Present |
| `orders.webp` | Present |

### Crypto dashboard — `public/images/projects/crypto-dashboard/`

| File | Status |
| --- | --- |
| `hero.webp` | Present |
| `dashboard.webp` | Present |

UI-only scope. Do not add trade-execution claims without evidence.

### Real estate AI — `public/images/projects/real-estate-ai/`

| File | Status |
| --- | --- |
| `hero.webp` | Present |
| `property-listing.webp` | Present |
| `chatbot.webp` | Present |
| `inquiry.webp` | Present |

Vector database vendor still unknown.

### Restaurant — `public/images/projects/restaurant/`

| File | Status |
| --- | --- |
| `hero.webp` | Present |
| `menu.webp` | Present |
| `booking.webp` | Present (account creation screen) |

Reservation and payment screens were not supplied.

### Travel booking — `public/images/projects/travel-booking/`

| File | Status |
| --- | --- |
| `hero.webp` | Present |
| `search-results.webp` | Present |
| `booking.webp` | Present |
| `admin-package.webp` | Present |

Flight and hotel supplier screens were not supplied.

Permission to publish screenshots was not separately confirmed. Files in these folders are live on the site.

## URLs

| Item | Status |
| --- | --- |
| Production site URL (`NEXT_PUBLIC_SITE_URL`) | Not set. No canonical URL and no sitemap entries until it is. |
| GitHub | Not verified. `profile.github` is `null`. The handle `nabeelhussaindev` is not linked. |
| LinkedIn | Not verified. `profile.linkedin` is `null`. |
| All project live URLs | Not provided. Buttons hidden. |
| All project repositories | Not provided. Buttons hidden. |

## Permissions

| Item | Status |
| --- | --- |
| Employer names from the resume | Shown: Pixalbotics, Trans Global Services, Raazee Therapeutics, Eazisols, AZ Solutions. |
| BrightSign end-client brand | Not provided. Not shown. The case study says the work was done at Pixalbotics. |
| Screenshot publication | Not separately confirmed. Files in the folders above will be visible after a build. |

## Facts still missing

These sections were left out or kept general. Add them in `content/projects.ts` when you have them. Do not invent numbers.

### BrightSign Digital Signage Platform

- Separate project dates. The page uses the Pixalbotics employment dates and says so.
- End-client name, if it may be shown.
- Backend language and database. They are not named in the resume for this platform, so they are not in the stack.
- A written technical-challenge or implementation-decision narrative. The page lists documented behavior instead of guessing why a choice was made.
- Device counts, uptime, or customer metrics.
- Live URL and repository, if they can be public.

### SaaS HRMS — Trans Global Services

- Which HR modules exist (payroll, attendance, leave, and so on). None are named, so none are claimed.
- Problem statement beyond “SaaS HRMS platform”.
- Technical challenges and implementation decisions.
- Verified outcomes other than the capabilities already in the resume.
- Live URL and repository.

The role end date on the resume is March 2026, so the copy uses past tense.

### Stock management — Raazee Therapeutics

- Module list beyond database, API, and UI. Barcode scanning, forecasting, warehouse counts, and reporting are not claimed.
- Technical challenges and implementation decisions.
- Verified metrics.
- Live URL and repository.

### LinkedIn projects added as case studies

Fruits delivery, crypto dashboard UI, real-estate AI marketplace, restaurant site, and travel booking are live case studies. Still missing for each where relevant:

- Ticket-level personal responsibilities beyond the LinkedIn summary
- Confirmed client brand names
- Live and repository URLs
- Challenge narratives
- Metrics

Restaurant and travel still carry agency-style listed capabilities that were not fully evidenced by screenshots.

## Social and contact

- Email and phone are wired as `mailto:` and `tel:` links.
- There is no contact form, because there is no mail service. A form that pretends a message was sent is not included.
- Availability and response time are not stated.
