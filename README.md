# Woneed.com — Static Site Package

Pure static HTML/CSS/JS site for the **AI & Automation Workflows for Solopreneurs & Freelancers** niche.
No build step, no Node, no Git required. Deploy directly to Cloudflare Pages via Direct Upload.

## Directory

```
woneed-site/
├── index.html                  Home
├── about.html                  About / editorial standards
├── contact.html                Contact
├── privacy.html                Privacy Policy (GDPR/CCPA)
├── cookie-policy.html          Cookie Policy
├── robots.txt
├── sitemap.xml
├── css/style.css               Global styles (local, no CDN fonts)
├── js/consent.js               Self-hosted cookie consent + gated AdSense loader
├── workflows/
│   ├── index.html              Workflow listing
│   ├── client-intake-proposal-workflow.html
│   ├── invoice-reminder-late-payment-automation.html
│   ├── ai-blog-post-workflow.html
│   └── transcript-to-social-clips-workflow.html
├── prompts/index.html          Prompt library
├── tools/index.html            Tool directory
└── templates/index.html        Reusable templates & checklists
```

## Before you go live

1. **AdSense client ID**
   Open `js/consent.js` and replace `ca-pub-XXXXXXXXXXXXXXXX` with your real AdSense publisher ID.
   AdSense script loads only after the visitor accepts non-essential cookies.

2. **Contact email**
   In `contact.html`, replace `hello@woneed.com` with your monitored address.

3. **Canonical / sitemap URLs**
   All URLs already point to `https://woneed.com/`. If you use another domain, search-and-replace the domain.

4. **Ad slots**
   Each `.ad-slot` div is a reserved, fixed-height container (prevents CLS). Once AdSense is approved,
   place your ad unit markup inside the relevant slots, or enable Auto ads. Keep ad density modest:
   three to four units per long article.

## Deploy to Cloudflare Pages (Direct Upload)

1. Cloudflare dashboard → **Workers & Pages** → **Create** → **Pages** → **Upload assets**.
2. Name the project `woneed`.
3. Drag the **contents of this folder** (index.html at the root) or zip and upload.
4. After deployment, go to **Custom domains** and add `woneed.com` (and `www.woneed.com`),
   following Cloudflare’s DNS instructions.
5. Submit `https://woneed.com/sitemap.xml` in Google Search Console.

## Adding a new article

1. Copy one of the existing article HTML files in `workflows/`.
2. Rename it to your new slug, update `<title>`, meta description, canonical URL, H1 and content.
3. Add an internal link from `workflows/index.html` and any related article.
4. Add the new URL to `sitemap.xml`.
5. Re-upload the whole folder to Cloudflare Pages.

## Compliance notes

- Cookie consent is self-hosted; no third-party consent platform.
- Non-essential (advertising/analytics) scripts are blocked until consent is given.
- Privacy and cookie policy pages describe data collection, advertising cookies and user rights.
- Content avoids YMYL advice (medical, legal, investment diagnosis) and academic-dishonesty use cases.
