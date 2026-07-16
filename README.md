# CivicMapTrack portfolio site

A standalone, production-ready product showcase for CivicMapTrack Pakistan. This directory is intentionally independent from the mobile app (`../civic_services`) and operations web app (`../frontend-web`).

## Local development

```bash
npm install
npm run dev
```

Production verification:

```bash
npm run build
npm run preview
```

Copy `.env.example` to `.env.local` and set:

- `VITE_SITE_URL`: the final public site URL.
- `VITE_ANDROID_APK_URL`: a Cloudflare R2 public/signed URL or GitHub Release asset URL.
- `VITE_GITHUB_URL`: optional; no verified public repository URL was found in the source.

When the APK URL is unset, the download CTA explains what must be configured instead of sending visitors to a broken file.

## Deploy to Vercel

1. Import the repository and set **Root Directory** to `web`.
2. Vercel detects Vite; `vercel.json` also declares `npm run build` and `dist`.
3. Add the environment values above, then deploy.

## Deploy to Netlify

1. Create a new site from the repository and set **Base directory** to `web`.
2. `netlify.toml` supplies the build command, publish directory, SPA fallback, cache policy, and security headers.
3. Add the environment values above, then deploy.

## APK hosting

The repository has an Android release APK at `../civic_services/android/app/build/outputs/apk/release/app-release.apk` (approximately 69.3 MiB). It is deliberately not copied into this directory.

Use the existing Cloudflare R2 workflow from `../frontend-web/netlify/functions/apk-download.js`, or upload versioned builds to GitHub Releases. R2 is the best fit for the current project because it is already integrated, keeps large binaries out of Git and site builds, and can serve them through a public or short-lived signed URL.

## Real screenshot replacement list

No mobile screenshots were present in the repository. The landing page therefore uses source-accurate UI reconstructions and labels them honestly. Capture these six screens on the same Android device at the same resolution:

1. Login
2. Sign up
3. Dashboard (with populated personal and nearby complaints)
4. Report complaint (location selected and one photo attached)
5. Complaint detail (images, map, and timeline visible)
6. Settings (populated profile)

Export WebP at 2× density, place files in `public/screens`, and replace the `ScreenPreview` calls in `src/App.tsx` with optimized `<picture>` elements. Avoid real phone numbers, email addresses, precise home locations, or other personal data in captures.

## Final pre-launch edits

- Replace `https://your-domain.com` in `public/robots.txt` and `public/sitemap.xml`.
- Set `VITE_SITE_URL` so the canonical tag points at the real domain.
- Verify `VITE_ANDROID_APK_URL` on a physical Android device.
- Add `VITE_GITHUB_URL` only if the repository is public.
