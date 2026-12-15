# Static hosting deployment contract

Deploy only language-tools/out from a successful five-converter validation run.

Required behavior:
- Canonical origin https://baatbaaki.com
- Serve directory index.html at trailing-slash routes.
- Redirect alternate host and HTTP to canonical HTTPS, preserving paths.
- Missing paths must return HTTP 404 (custom 404.html body) or intentional 410 for retired news URLs. Never use a homepage fallback with HTTP 200.
- Serve sitemap.xml, robots.txt, style.css, app.js, favicon.svg and third-party-notices.txt with correct MIME types.
- Preserve existing MX and mail-related TXT records during DNS changes.
- Do not publish repository source, package-lock.json, dependency-tree.json, screenshots or license-evidence directory.
- Do not delete or stop the old VPS deployment until new host and DNS cutover are verified.

Acceptance checks:
- Homepage and all five converter routes HTTP 200.
- Contact page includes admin@baatbaaki.com.
- Sitemap lists only canonical indexable pages.
- Chanakya route and arbitrary missing route return HTTP 404 or 410.
- HTTPS certificate valid for canonical domain.
- Verify browser conversion, downloads and mail delivery.
- Confirm exact installed library copyright notices and independent conversion samples prior to production approval.

This contract is provider-neutral. Hosting capability and DNS values must be obtained from the actual selected provider; do not invent them.
