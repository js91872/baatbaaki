# Production cutover and Google compliance checklist

Status: development preview, not approved for public distribution.

## Before cutover
- Confirm latest CI success, inspect screenshots and verify all six converter pages.
- Resolve Chanakya copyright/permission notice and mapping provenance; verify exact other third-party notices against installed files.
- Independently validate representative real legacy documents. Automated examples do not establish exhaustive accuracy.
- Test receiving mail at admin@baatbaaki.com.
- Export old sitemap and Search Console indexed URLs; retain old deployment, DNS records and backup.
- Check Search Console manual actions and security reports.
- Choose production static hosting with custom domain, HTTPS and genuine 404 responses; serve only language-tools/out, not source or CI artifacts.
- Verify staging is access-controlled or noindex, and remove staging-only restrictions before production.

## Cutover
- Preserve mail-related MX, TXT, SPF, DKIM and DMARC records. Change only required web DNS records.
- Serve canonical HTTPS baatbaaki.com URLs, redirect alternate host/protocol to matching canonical paths.
- Return 404 or 410 for obsolete news URLs without relevant replacements. No blanket homepage redirects or SPA fallback returning 200.
- Test known old URLs, arbitrary missing URLs, all new pages, sitemap, robots, static assets and TLS.
- Verify clipboard, TXT downloads and conversion in real desktop and mobile browsers.
- Roll back if TLS, DNS, functionality or status checks fail. Do not disconnect old VPS service before successful cutover.

## Search Console
- Keep existing domain property; submit replacement sitemap only after production verification.
- Inspect homepage and priority converter URLs; monitor indexing, soft 404, crawl errors and impressions.
- No change-of-address request for same domain; no promise of ranking recovery.

## AdSense
- Do not apply until public site works and copyright, content and support gates are satisfied.
- Use only actual publisher ID for ads.txt when applicable. No fabricated IDs.
- Update privacy policy for actual advertising and tracking behavior; configure applicable consent requirements before serving ads.
- Keep ads distinguishable from convert, paste, copy and download controls. No ads on error or empty-content screens.
- Google approval is not guaranteed; no arbitrary word count or page count target.

References:
https://developers.google.com/search/docs/essentials/spam-policies
https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes
https://support.google.com/adsense/answer/7299563
https://support.google.com/adsense/answer/10502938
