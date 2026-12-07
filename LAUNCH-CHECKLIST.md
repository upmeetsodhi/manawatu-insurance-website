# Manawatu Insurance website launch checklist

This repository currently builds a **preview**. The preview is marked `noindex` and its enquiry form does not send or save details. Do not point the live domain at it.

## Prepared

- Static pages at `/`, `/about/`, `/services/`, `/contact/`, `/disclosure/`, and `/sitemap/`.
- Individual page titles, descriptions, canonical URLs, structured data, sitemap, and robots file.
- Existing topical coverage carried into the services page; adviser statements and joint statement linked from the site.
- Mobile layouts checked at 390 px width; no horizontal overflow in the five key pages.
- Preview build check runs in GitHub Actions after the repository is created.

## Before a live-domain build

1. Create a Manawatu Insurance owned Microsoft Form with name, email, area of interest, and a short enquiry field. Allow anyone to respond, omit file uploads, and copy the **embed URL** (with `embed=true`). Enter it as `VITE_MICROSOFT_FORM_URL` for the live build. The preview remains a demonstration form.
2. In the business's Microsoft 365 account, create a Power Automate flow: Microsoft Forms “When a new response is submitted” → “Get response details” → Office 365 Outlook “Send an email (V2)” to `admin@manawatuinsurance.co.nz`. Include all form fields and the response ID in the email. The flow and Form should be owned by the business, not a personal account.
3. Submit fresh test enquiries from desktop and mobile. Verify that both responses appear in the Microsoft Form and that the matching emails reach the admin mailbox with all fields. Test a failure or disabled-flow case and provide a phone/email fallback. Do not set `MANAWATU_ENQUIRIES_VERIFIED=1` before these checks pass.
4. John has approved the disclosure copy. The linked John, Shane, Kayne and joint statements opened as viewable PDFs in a clean browser without a Microsoft sign-in on 24 November 2026. Review the newly added Microsoft Forms privacy wording before launch.
5. Remove the concept banner, demo wording, and old-site link. Keep the live build blocked until the preceding checks pass.
6. The GitHub repository and preview are in Upmeet's account for now. Arrange transfer to business control later if desired.
7. Verify GitHub-hosted pages, HTTPS, custom domain, redirects from old paths, and the form on the staging URL before the DNS cutover. Preserve Microsoft 365 mail DNS records.
8. Recheck titles, metadata, canonical URLs, sitemap, robots rules, analytics, and Search Console. Submit the sitemap after launch and monitor crawl/indexing and enquiries.
9. Keep the old WebCanny site and DNS rollback details available during the launch window.

The build is intentionally blocked when `MANAWATU_LIVE_DOMAIN=1` unless `VITE_MANAWATU_LIVE=1`, `VITE_ENQUIRY_PROVIDER=microsoft_forms`, a valid `VITE_MICROSOFT_FORM_URL`, and `MANAWATU_ENQUIRIES_VERIFIED=1` are supplied. The final variable is a guard, not proof: use it only after the checks above are recorded. The preview workflow deliberately continues to publish `noindex` demo pages.
