# Hariharan Palanivel — Portfolio

A responsive React + Vite portfolio with cinematic section reveals, a custom cursor, magnetic interactions, animated project cards, and EmailJS contact-form integration.

## Run locally

1. Install Node.js (LTS).
2. Extract this ZIP and open the folder in VS Code.
3. In the project terminal:

   ```bash
   npm install
   npm run dev
   ```

4. Open the local URL printed by Vite (usually `http://localhost:5173`).

## Email integration (EmailJS)

The contact form is wired to EmailJS. To enable real email delivery:

1. Create a free account at [EmailJS](https://www.emailjs.com/).
2. Connect the email service you want to receive portfolio enquiries at.
3. Create an email template. Suggested template variables:
   - `{{from_name}}`
   - `{{from_email}}`
   - `{{subject}}`
   - `{{message}}`
   - `{{to_email}}`
4. Copy `.env.example` to `.env` and fill in your EmailJS Service ID, Template ID and Public Key.
5. Set the template's recipient to your email address (`harishps1219@gmail.com`) or use `{{to_email}}`.
6. Restart the dev server after editing `.env`.

Never put an EmailJS private key or any other secret in frontend code. The public key is intended for browser use. Add EmailJS domain restrictions and CAPTCHA/rate limiting in your EmailJS account before publishing.

If EmailJS values are missing, the form opens a pre-filled email draft as a fallback rather than pretending the message was sent.

## Personal details to verify before publishing

- Phone number and contact email
- Work history dates and role descriptions
- Project implementation status and repository/demo URLs
- EmailJS template variable names
- LinkedIn and GitHub URLs

The project descriptions are polished portfolio case-study content. Keep only the claims that accurately reflect work you have actually completed; update status labels and add real screenshots, repositories and live demos when available.

## Build for deployment

```bash
npm run build
```

Upload the generated `dist` folder to Vercel, Netlify, or another static host. Add the same `VITE_EMAILJS_*` environment variables in the hosting provider's project settings.
