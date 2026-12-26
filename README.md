# Muskan Boutique website

A static site: no server, database or build step.

## Publish it (free)
1. Go to https://app.netlify.com/drop
2. Drag the whole `muskan-boutique` folder onto the page.
3. Sign up when asked, so the site stays online.

GitHub Pages or Cloudflare Pages also work.

## Turn on the forms (once)
1. On the LIVE site, send one test enquiry. It will show "could not be sent" - that is expected the first time.
2. Open 2005usmanmalik@gmail.com (check Spam too) and click the FormSubmit activation link.
3. Send another test. It should arrive by email.
If the contact form also asks for activation, repeat for it.

Forms do not send if you just double-click index.html; the site must be online.

## WhatsApp
Put your number in `main.js`: const WHATSAPP_NUMBER='923001234567';

## Hide your email (optional)
The activation email includes a random code. Replace the email address in the two
`action="https://formsubmit.co/..."` lines in index.html with that code.
