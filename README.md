# Nabeel Hussain — portfolio

Personal site for Nabeel Hussain, a full-stack software engineer in Lahore. The homepage and three case studies are static content. There is no database, CMS, or contact form.

## Requirements

- Node.js 22 or newer
- npm

React is pinned to 19.3.0. `@react-three/fiber` 9.8 only accepts React 19 below 19.4, and that pin is also set in `package.json` `overrides`.

## Scripts

```bash
npm install
npm run dev
npm run lint
npm run typecheck
npm run build
npm start
```

`npm run dev` starts the local site at [http://localhost:3000](http://localhost:3000).

## Site URL

Canonical links, the sitemap, and the Person schema `url` use the deployment host.

On Vercel, the build reads `VERCEL_PROJECT_PRODUCTION_URL` or `VERCEL_URL` automatically. Set `NEXT_PUBLIC_SITE_URL` only when a custom domain should replace that host.

```bash
NEXT_PUBLIC_SITE_URL=https://example.com
```

Do not invent a domain in the source.

## Where to edit content

| What | File |
| --- | --- |
| Name, title, email, phone, social URLs | `content/profile.ts` |
| About copy | `content/profile.ts` (`aboutParagraphs`) |
| Projects | `content/projects.ts` |
| Jobs | `content/experience.ts` |
| Skills | `content/skills.ts` |
| Education | `content/education.ts` |
| Navigation labels | `content/navigation.ts` |
| 3D bone names and rotation limits | `content/avatar.ts` |
| Asset paths | `content/avatar.ts` and each project’s `screenshotDir` |

Leave `github` and `linkedin` as `null` until the URL is verified. The resume handle `nabeelhussaindev` is not a link.

To publish a live demo or repository button, set `liveUrl` or `repositoryUrl` on that project. `null` hides the button. Do not use `#`.

Set `displayScreenshots` to `false` if a project’s images should stay off the site.

## Replacing assets

Put files in `public` using these names, then restart `npm run dev` or run `npm run build` again. The build writes `content/asset-manifest.json` from the files that are present.

```text
public/images/profile/portrait.webp
public/images/projects/brightsign/hero.webp
public/images/projects/brightsign/dashboard.webp
public/images/projects/brightsign/scheduling.webp
public/images/projects/brightsign/device-monitoring.webp
public/images/projects/hrms/hero.webp
public/images/projects/hrms/dashboard.webp
public/images/projects/hrms/employee-management.webp
public/images/projects/stock-management/hero.webp
public/images/projects/stock-management/dashboard.webp
public/images/projects/stock-management/inventory.webp
public/images/projects/fruits-vegetables/hero.webp
public/images/projects/fruits-vegetables/product-listing.webp
public/images/projects/fruits-vegetables/ordering.webp
public/images/projects/crypto-dashboard/hero.webp
public/images/projects/crypto-dashboard/dashboard.webp
public/images/projects/real-estate-ai/hero.webp
public/images/projects/real-estate-ai/property-listing.webp
public/images/projects/real-estate-ai/chatbot.webp
public/images/projects/restaurant/hero.webp
public/images/projects/restaurant/menu.webp
public/images/projects/restaurant/booking.webp
public/images/projects/travel-booking/hero.webp
public/images/projects/travel-booking/search-results.webp
public/images/projects/travel-booking/booking.webp
public/models/avatar.glb
public/resume/nabeel-hussain-resume.pdf
```

Other image files dropped into a project folder are shown too. Known filenames use the captions in `content/projects.ts`. Update those captions when the real screen is different.

`portrait.webp` is the hero photograph. `avatar.glb` replaces it on desktop with a rigged model. On a phone, the photograph is used when both exist. If only the model exists, phones get a still, lit model without pointer control.

Reference photos, if you add them, are not rendered:

```text
public/images/profile/reference-front.jpg
public/images/profile/reference-three-quarter.jpg
```

Anything under `public/` can be requested by URL. Keep private reference photos outside `public/` if they should not be downloadable. `robots.ts` asks crawlers not to index those two paths. That does not block a direct request.

The resume link appears only when `public/resume/nabeel-hussain-resume.pdf` exists.

## 3D avatar

The viewer does not play animation clips, so head and eye control does not fight skeletal tracks. Idle motion moves the whole model group, not the bones. Each frame builds the pose from the bone’s original quaternion. It does not add rotation on top of the previous frame.

After adding `avatar.glb`, open the browser console in development and read `[avatar] bones`. Copy the real head and eye bone names into `content/avatar.ts` if the defaults do not match. If the head turns the wrong way, flip `yawSign` or `pitchSign`.

A photograph or a generated PNG is not treated as a rigged model.

## Deployment

The site is a Next.js App Router app.

- Vercel: import the repository and deploy. The build command is `npm run build`. Set `NEXT_PUBLIC_SITE_URL` only for a custom domain.
- Any Node host: `npm run build` then `npm start`. The server listens on port 3000 unless `PORT` is set.

Add images and the resume before the production build you intend to publish. Files added after a build are not included until the next build.

## Motion

GSAP drives the entrance, project parallax, and experience timeline. Lenis smooths wheel scrolling and shares GSAP’s ticker, so there is not a second animation loop. `prefers-reduced-motion` turns off Lenis, parallax, pointer tilt, and the 3D look-at. Links, text, and buttons still work if JavaScript does not run.
