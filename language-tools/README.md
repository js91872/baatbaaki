# BaatBaaki — isolated redevelopment

Pre-release static website. Do not publish until release gates are satisfied.

## Build
Node 22; run npm install --ignore-scripts, npm rebuild esbuild, npm run build and node tests/audit-build.mjs from language-tools. CI also runs the Chromium desktop/mobile tests. Only out/ is a deployable web root; screenshots and dependency reports must not be served publicly.

## Current scope
Six plain-text converters: Kruti Dev 010 in both directions, DevLys 010 to Unicode, Chanakya to Unicode, Asees to Unicode and Anmol Lipi to Unicode. No document-format preservation or typing tests. No fonts bundled. DevLys uses the common Kruti Dev mapping; independent font-specific accuracy validation is outstanding.

## Release gates
- Commit a verified package-lock.json corresponding to the pinned dependencies and use npm ci.
- Review actual package license files and mapping provenance; include required notices in distributed output.
- Validate real legacy documents, including difficult conjuncts, punctuation, Gurmukhi marks and mixed encodings.
- Verify all published examples, static SEO checks, Chromium smoke tests and screenshots.
- Configure a verified public contact channel and hosting-specific privacy disclosures.
- Establish correct HTTP 404/410 behavior for retired news URLs; avoid blanket homepage redirects.
- Verify production host, HTTPS, canonical URLs and rollback procedure before cutover.

Upstream candidates: https://github.com/KovaPDF/krutidev-unicode ; https://www.npmjs.com/package/@atthebunga/gurmukhi-legacy ; https://github.com/vineet-287/npm-hindi-converter . License and provenance not yet approved. The Chanakya dependency currently requires classic-script bundling because of undeclared variables; prefer an audited upstream fix or scoped patch before release.

Existing production files remain untouched.
