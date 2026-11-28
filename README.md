# Solder website

The public marketing site for Solder: AI order entry for plumbing supply distributors.
One static page, no framework and no build step. The product itself lives in a separate repo.

## Files

| File | What it is |
|---|---|
| `index.html` | All the page copy and sections |
| `assets/styles.css` | All styling (colors are the same blue ramp as the Solder app) |
| `assets/app.js` | The interactive demo, the contact form, scroll effects |
| `assets/fonts/` | Inter and Caveat, self-hosted (SIL Open Font License) |
| `assets/favicon.svg`, `assets/og.png` | Tab icon and link-preview image |

## Editing

- **Copy:** edit the text in `index.html`.
- **ERP list:** the `<ul class="erps">` in `index.html`.
- **Demo orders:** the `SAMPLES` object at the top of `assets/app.js`. The item IDs there are invented.
- **Preview locally:** `python3 -m http.server` in this folder, then open `http://localhost:8000`.

## Contact form

The form posts to [FormSubmit](https://formsubmit.co), which forwards each message by email.
The destination address is the `action` of `<form id="contact-form">` in `index.html`.

1. The first message ever sent triggers a one-time "Activate Form" email to that address. Click it.
2. After that, every message arrives as an email. Replying goes straight to the sender.
3. Optional: FormSubmit's activation email includes a random alias. Put it in the form's `action`
   in place of the address to keep the address out of the page source.

## Publishing (GitHub Pages)

Repo **Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: `main`, folder `/ (root)`**.
The site is then served at `https://sammyq724.github.io/SolderAI/`. Every push to `main` republishes it.
