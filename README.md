# 5PL Logistics Solutions — Next.js static website

An independently styled implementation based on the supplied design direction: navy, orange and warm white, original wordmark treatment, local illustrative photography and full responsive sections.

## Development
Requires Node.js 20.9 or newer (Node 22 LTS recommended).
```bash
npm ci
npm run dev
```
Open http://localhost:3000.

## Production static export
```bash
npm run build
npm run preview
```
The generated `out/` directory is the deployable static website. It contains HTML, scripts, styles, optimized WebP images, robots.txt and sitemap.xml. Copy the **contents** of `out/` to a static web root (Nginx, Apache, S3/CloudFront, or configure the static output directory on your hosting provider). No Node.js process or database is needed to serve the export. The included out/ was built using the domain in the example config.

### Nginx example
```nginx
server {
    listen 80;
    server_name your-domain.example;
    root /var/www/5pl;
    index index.html;
    location / {
        try_files $uri $uri/ =404;
    }
    error_page 404 /404.html;
}
```
Set up HTTPS with your hosting provider or certificate tooling.

## Project structure
- `app/` — Next.js App Router, page metadata, per-service/industry static routes, global CSS, sitemap, robots and favicon.
- `components/` — reusable header, hero, service slider, advanced services, facility, industries, process, business plans, values, quote, footer, and reusable UI.
- `lib/content.js` — centralized company contacts, descriptions, services, industries and plan data.
- `public/images/` — local generated WebP marketing illustrations.
- `out/` — prebuilt standalone static export.

## SEO and accessibility
- Static HTML for 17 content pages (home, five top-level pages and eleven detail pages).
- Page-specific titles, descriptions and canonical URLs.
- Open Graph metadata, Twitter card, organization JSON-LD, sitemap and robots.txt.
- Semantic headings, labelled forms, alt text, keyboard controls, mobile navigation and reduced-motion support.
- Local compressed imagery and a locally packaged Manrope variable font; no remote font dependency.
- Set NEXT_PUBLIC_SITE_URL to the actual public URL before your final production build. The default is inferred from the provided email domain and should be confirmed.
- Confirm business information, marketing claims, package inclusions, certifications and figures from the provided screenshots before going live. Illustrations are not actual facility photographs. Replace the textual brand treatment and illustrative images with approved company assets when available. Search engine rankings are not guaranteed.

## Quote form and shipment dashboard
The form validates fields and prepares an email draft addressed to the configured email. It does **not** send an email directly or store an enquiry. A copy-details fallback is available. To deliver requests from the website itself, connect a real form-processing endpoint or a contact form provider with server-side validation and spam protection. Never place private credentials in the static frontend.

The shipment card and control tower are interactive illustrative examples, not connected to live shipment data.

## Visual assets
Generated original marketing imagery: truck on a mountain highway, cold warehouse, and a nine-scene photographic contact sheet of UAE waterfront, freight containers, cargo aircraft, medical cold chain, perishables, industrial refinery, fine art, data centre and modern office. These were generated with the built-in image generation tool and compressed/cropped into local WebP files. The on-site imagery and logo treatment should be replaced with authorized company assets if required.

## V1.1 update
- The How we work timeline activates Plan → Clear → Store → Deliver on entering the viewport, drawing each connector in order. It plays once per page visit and remains completed. Mobile uses a vertical timeline; reduced-motion users see the completed state.
- A narrowly scoped hydration warning safeguard on the body handles attributes injected by browser extensions such as ColorZilla. If the warning appears again, test with extensions disabled; React hydration diagnostics remain enabled elsewhere.
# logistic
