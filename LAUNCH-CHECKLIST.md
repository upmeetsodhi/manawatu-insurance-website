# Manawatu Insurance website launch checklist

This repository currently builds a **preview**. The preview is marked `noindex` and its enquiry form does not send or save details. Do not point the live domain at it.

## Prepared

- Static pages at `/`, `/about/`, `/services/`, `/contact/`, `/disclosure/`, and `/sitemap/`.
- Individual page titles, descriptions, canonical URLs, structured data, sitemap, and robots file.
- Existing topical coverage carried into the services page; adviser statements and joint statement linked from the site.
- Mobile layouts checked at 390 px width; no horizontal overflow in the five key pages.
- Preview build check runs in GitHub Actions after the repository is created.
- Formspree accepted a website form test and recorded it in its Inbox on 7 December 2026. The admin mailbox owner confirmed that the latest notification reached the Outlook Inbox after marking the sender as not junk.
- A mobile-width (390 px) production build had no horizontal overflow. Its Formspree test, **Mobile production test**, was accepted and recorded in Formspree's Inbox on 7 December 2026. Admin mailbox delivery is awaiting confirmation.

## Before a live-domain build

1. Use the Formspree form **Manawatu Insurance website enquiries**, endpoint `https://formspree.io/f/mjyrvdba`, with the verified notification recipient `admin@manawatuinsurance.co.nz`. Keep the Formspree account under business control. Enter the endpoint as `VITE_FORMSPREE_ENDPOINT` for a live build. The preview remains a demonstration form.
2. The desktop end-to-end delivery check passed on 7 December 2026: the test reached Formspree and the admin Inbox. The local production build's mobile-width test was accepted and recorded by Formspree; verify that its matching notification reaches the admin Inbox. The first real-domain submission will still need a post-cutover check. Keep the phone/email fallback available. Do not set `MANAWATU_ENQUIRIES_VERIFIED=1` for deployment until the mobile notification is confirmed.
3. John has approved the disclosure copy. The linked John, Shane, Kayne and joint statements opened as viewable PDFs in a clean browser without a Microsoft sign-in on 24 November 2026. Review the newly added Formspree privacy wording before launch.
4. Remove the concept banner, demo wording, and old-site link. Keep the live build blocked until the preceding checks pass.
5. The GitHub repository and preview are in Upmeet's account for now. Arrange transfer to business control later if desired.
6. Verify GitHub-hosted pages, HTTPS, custom domain, redirects from old paths, and the form on the staging URL before the DNS cutover. Preserve Microsoft 365 mail DNS records.
7. Recheck titles, metadata, canonical URLs, sitemap, robots rules, analytics, and Search Console. Submit the sitemap after launch and monitor crawl/indexing and enquiries.
8. Keep the old WebCanny site and DNS rollback details available during the launch window.

The build is intentionally blocked when `MANAWATU_LIVE_DOMAIN=1` unless `VITE_MANAWATU_LIVE=1`, `VITE_ENQUIRY_PROVIDER=formspree`, a valid `VITE_FORMSPREE_ENDPOINT`, and `MANAWATU_ENQUIRIES_VERIFIED=1` are supplied. The final variable is a guard, not proof: use it only after the checks above are recorded. The preview workflow deliberately continues to publish `noindex` demo pages.
