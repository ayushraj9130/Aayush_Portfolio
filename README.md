# Aayush Chaurasiya — Developer Portfolio

A responsive React + Vite + TypeScript portfolio with a dark/light theme, mobile navigation, project data, education timeline, and a validated contact form integration point.

## Requirements
- Node.js 20.19+ or 22.12+
- npm

## Install and run
```bash
npm install
npm run dev
```
Open the local URL printed by Vite (usually http://localhost:5173).

## Quality checks
```bash
npm run lint
npm run build
npm run preview
```

## Customize your information
Edit `src/data/portfolio.ts`:
- `personal`: email, GitHub, LinkedIn, location, profile photo and resume path.
- `skills`: only add skills you have actually learned and can demonstrate.
- `projects`: add project objects to the array. Each project supports title, description, features, stack, status, GitHub URL and demo URL.
- `education` and `languages`: update as needed.

The current skills list intentionally contains only the verified Python topics provided. Other technologies are not presented as completed skills.

## Add your profile photo
Replace `public/images/profile-placeholder.svg` with your own optimized image (for example `profile.webp`), then update `personal.profileImage` in `src/data/portfolio.ts`. Keep a square or portrait crop and provide meaningful alt text in `src/sections/Hero.tsx`.

## Add your resume
Place your real PDF at `public/resume/Aayush_Chaurasiya_Resume.pdf`. The portfolio currently does not display a fake download link. To enable a resume button, add a link in the hero section after the actual file is present; use the `personal.resumePath` value. Do not publish private details you do not want public.

## Configure contact form
The form validates name, email and message in the browser. It will not claim to send messages until connected.
1. Create a form at [Formspree](https://formspree.io/).
2. Copy the endpoint URL for your form.
3. Create `.env` in the project root and add:
   ```env
   VITE_FORMSPREE_ENDPOINT=https://formspree.io/f/your-form-id
   ```
4. Restart the dev server or rebuild the site. Keep secrets out of source control. Formspree's endpoint is public by design; do not put private API keys in frontend variables.

Without this setting, the form shows a clear configuration message and does not send anything.

## Run a production build
```bash
npm run build
npm run preview
```
The optimized static site is generated in `dist/`.

## Deploy to Vercel
1. Push this folder to a GitHub repository.
2. Import the repository in Vercel.
3. Framework preset: Vite. Build command: `npm run build`. Output directory: `dist`.
4. Add `VITE_FORMSPREE_ENDPOINT` in Project Settings → Environment Variables if using the form.
5. Deploy.

## Deploy to Netlify
1. Push the project to GitHub and import it in Netlify.
2. Build command: `npm run build`. Publish directory: `dist`.
3. Add `VITE_FORMSPREE_ENDPOINT` under Site configuration → Environment variables if using the form.
4. Deploy.

## Remaining placeholders
- Profile image: replace the illustrated placeholder.
- Resume PDF: add your actual resume file.
- Email: replace `YOUR_EMAIL@example.com`.
- GitHub and LinkedIn: add your actual profile URLs.
- Project repository and live demo: add only when published.
- Contact form: connect a Formspree endpoint.
- Experience, certificates and achievements: intentionally omitted until verified information is available.

## Notes
- Theme preference is persisted in local storage.
- Navigation uses semantic anchors and a keyboard-accessible mobile toggle.
- No API keys or personal credentials are included.
- The visual project preview is illustrative; it is not a screenshot of the actual application.
