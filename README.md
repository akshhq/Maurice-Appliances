# Maurice Appliances website

The Maurice Appliances marketing site and product catalogue for `www.mauriceappliances.in`. The frontend is static HTML, CSS and JavaScript. PHP handles form submissions; there is no database, checkout, admin panel or frontend build step.

## Repository map

| Path | Purpose |
| --- | --- |
| `index.html` | Homepage, featured ranges, Product Finder and dealer callback form. Also the source markup for shared navigation. |
| `products.html`, `product.html`, `category.html` | Catalogue, model details and category alias. Model URLs use `product.html?cat=<category>&model=<slug>`. |
| `company/`, `contact/`, `dealers/`, `legal/`, `support/` | Company, contact, dealer, policy and customer support pages. |
| `assets/js/`, `assets/css/` | Frontend modules, catalogue and company data, shared styles and page styles. |
| `assets/images/`, `media/` | Published product WebPs, brand assets, hero banners and files linked on Downloads. |
| `api/`, `composer.json`, `.env.example` | PHP form handler, Composer dependencies and configuration template. |
| `google-apps-script.js` | Optional Google Sheets webhook source maintained in Apps Script, not served by the website. |
| `scripts/`, `tests/`, `docs/` | Repository generation, validation, tests and design notes. Not production routes. |
| `robots.txt`, `sitemap.xml` | Crawler directives and generated canonical URLs. |
| `favicon.ico`, `browserconfig.xml`, `manifest.json`, `service-worker.js` | Browser icons and metadata. The current pages do not register the service worker. |

## Preview and check

Use Node.js 24 for the maintenance commands. No npm installation is required.

```sh
node --test tests/homepage-improvements.test.mjs
node scripts/sync-navigation.mjs --check
node scripts/generate-seo.mjs --check
node scripts/audit-repository.mjs
git diff --check
```

Use an HTTP server rather than opening `index.html` with `file://`; browser modules need an HTTP origin. For a local frontend preview without handling forms, run `python -m http.server --bind 127.0.0.1 8000` **from an extracted release archive**, not this checkout. Open `http://127.0.0.1:8000/`. This static preview does not execute PHP.

## Maintain the catalogue and navigation

1. Update `assets/js/data/products.js`. Keep existing category IDs and model slugs stable so old links still resolve. Keep legacy listings when technical data is missing; use `null` for unverified MRP and omit unverified specifications.
2. Use the exact model's WebP in `assets/images/catalogue-verified/`. Keep original proportions and retain transparency where the correct cutout is available. A sharper picture of a different variant is not a substitute.
3. Edit desktop and mobile navigation in `index.html`, then run `node scripts/sync-navigation.mjs`. The script also refreshes the featured product image and price, mobile category counts and relative links.
4. Run `node scripts/generate-seo.mjs` after data or route changes. It rebuilds `sitemap.xml` and the collapsed Product directory in `products.html`. Don't hand-edit the generated block.
5. Run the checks above and verify the affected home, catalogue and model views at desktop and phone widths.

## Form configuration

Forms POST to `api/submit-form.php`. The handler loads `api/config.php`, which reads the server's local `.env`. Use PHP 8+ and run `composer install --no-dev --optimize-autoloader` to install PHPMailer for SMTP. Fill the `SMTP_*`, `FROM_*` and `TO_*` fields described in `.env.example`. Google Sheets logging is optional and uses `GOOGLE_SCRIPT_WEBAPP_URL` and `GOOGLE_SHEET_ID`. Never commit a real mailbox password or webhook URL.

## Release and hosting

A push to GitHub is not a verification that the Hostinger site updated.

1. Run the checks and commit the reviewed files. Create an upload package from that commit: `git archive --format=zip --output=maurice-release.zip HEAD`. The export rules exclude local notes, development files and setup templates. Never ZIP the working folder or upload `.git`.
2. Back up the existing deployment. Upload and extract the reviewed archive to the intended Apache/PHP document root, preserving the directory structure. Set the host's PHP and SMTP configuration separately.
3. Before installing production credentials, confirm the host blocks direct HTTP access to dotfiles and sensitive configuration. This repository does **not** ship an `.htaccess` that guarantees those rules. Do not expose a production `.env` on an unprotected server.
4. Verify the live home page, category and model links, downloads, and XML sitemap. Verify legacy PHP URLs individually before replacing them with exact routes or submitting the new sitemap. Test form delivery on staging with an approved test mailbox before relying on it in production.

## Tracked vs. local files

Track the website, public downloads, scripts, tests and documentation. Keep live credentials, the private source PDFs and original photos, `changes.txt`, audit exports, local tool settings, screenshots and installed dependencies outside commits. They are explicitly ignored, not deleted. Do not ignore all PDFs or WebPs: the site needs its published copies. Run `node scripts/audit-repository.mjs` to flag any new file that is neither tracked nor intentionally ignored.

See [LICENSE](LICENSE) for usage terms.
