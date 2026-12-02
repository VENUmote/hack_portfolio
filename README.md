# Mote Venu — Portfolio

A responsive React and Vite portfolio with React Router pages, Framer Motion transitions, GSAP butterfly effects, project detail pages, and a résumé-backed profile.

## Requirements

- Node.js 20.19 or newer
- npm

## Run locally

```powershell
npm.cmd install
Copy-Item .env.example .env
# Add your EmailJS IDs and public key to .env, then:
npm.cmd run dev
```

## Contact form setup

The form uses EmailJS. Create an EmailJS service and template, set the recipient to `motevenu8@gmail.com`, and include the template fields `from_name`, `reply_to`, `subject`, and `message`. Add the IDs and public key to a local `.env` file using `.env.example` as a guide. Restrict allowed origins in the EmailJS dashboard before deployment. The public key is intended for browser use; never put private service credentials in the Vite environment.

Without those values, the form displays an explicit setup message and provides a direct email link instead. A hidden honeypot and per-page cooldown deter casual spam; enable provider-side CAPTCHA/rate controls for stronger protection.

## Production build

```powershell
npm.cmd run build
npm.cmd run preview
```

The app uses browser routes. Configure your static host to rewrite unknown paths to `index.html` so direct visits to project detail pages work after deployment.

## Project structure

```text
assets/
  Mote_Venu_SDE_Resume.docx
public/
  assets/
    Mote_Venu_SDE_Resume.docx
    Mote_Venu_SDE_Resume.pdf
src/
  components/
  pages/
  App.jsx
  data.js
  main.jsx
  styles.css
tools/
  resume-print.html
index.html
vite.config.js
```

The résumé PDF is generated from the details in the supplied DOCX. No employment history, achievements, project demo links, or technology stacks were added where the résumé did not provide them.
