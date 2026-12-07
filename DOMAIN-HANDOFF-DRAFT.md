# Manawatu Insurance domain handoff — draft, do not apply yet

This is a website-only change plan. **Do not change DNS until the live GitHub Pages deployment has passed.** The enquiry has reached the admin Inbox from desktop and mobile tests. The disclosure PDFs have opened without Microsoft sign-in. The repository is set to live mode and `www.manawatuinsurance.co.nz` has been saved as the GitHub Pages custom domain. The current domain still serves the old website until the domain administrator changes its website records.

## Current public DNS snapshot (7 December 2026, NZ time)

| Host | Type | Current answer |
| --- | --- | --- |
| `manawatuinsurance.co.nz` | A | `174.138.191.36` |
| `www.manawatuinsurance.co.nz` | A | `174.138.191.36` |
| `manawatuinsurance.co.nz` | MX | `manawatuinsurance-co-nz.mail.protection.outlook.com` |

The current MX, SPF, DKIM, DMARC, Microsoft verification and other mail-related records must remain untouched. Do not change name servers.

## Proposed website records at cutover

1. Confirm the live GitHub Pages build succeeds. The custom domain `www.manawatuinsurance.co.nz` is already saved in the repository's **Settings → Pages**. Because deployment uses a custom GitHub Actions workflow, GitHub does not create or require a `CNAME` file.
2. Ask the domain administrator to replace the root-domain (`@`) website A answer with these four GitHub Pages A records: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`.
3. Ask the domain administrator to replace the `www` website A record with a CNAME to `upmeetsodhi.github.io` (without the repository name).
4. Enable HTTPS in GitHub Pages once its DNS and certificate checks pass. Confirm root redirects to `www` and both versions serve the new site.

GitHub documents these record values and recommends adding the custom domain in Pages before changing DNS: https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site

## Cutover checks

- Confirm `/`, `/about/`, `/services/`, `/contact/`, `/disclosure/`, `/sitemap/`, `/robots.txt`, and `/sitemap.xml` over HTTPS.
- Confirm the former `/about`, `/services`, `/contact`, and `/sitemap` paths redirect to their slash-suffixed pages.
- Confirm the live build has indexable search settings, page-specific canonical URLs and metadata, structured data, and the existing analytics ID.
- Submit an actual enquiry from the new domain on mobile and desktop; verify receipt in `admin@manawatuinsurance.co.nz`. Desktop and mobile pre-cutover tests already reached that Inbox on 7 December 2026.
- Check that Microsoft 365 mail remains usable and that its DNS records have not changed.
- Keep the former WebCanny answer `174.138.191.36` and its hosting account available for rollback during the launch window.

## Current hold

The old WebCanny site and mail DNS are unchanged. After cutover, leave the old hosting available until the HTTPS, SEO, route and enquiry checks pass; roll the website A/CNAME records back to the recorded old answers if the new site fails. GitHub may take time to issue the custom-domain HTTPS certificate after the DNS change.
