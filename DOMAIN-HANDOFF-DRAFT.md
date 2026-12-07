# Manawatu Insurance domain handoff — draft, do not apply yet

This is a website-only change plan. **Do not change DNS yet.** The enquiry has reached the admin Inbox from desktop and mobile tests. The disclosure PDFs have opened without Microsoft sign-in. The remaining release steps are the final business review, switching the repository to live mode, and adding the custom domain in GitHub Pages before the domain administrator changes DNS.

## Current public DNS snapshot (7 December 2026, NZ time)

| Host | Type | Current answer |
| --- | --- | --- |
| `manawatuinsurance.co.nz` | A | `174.138.191.36` |
| `www.manawatuinsurance.co.nz` | A | `174.138.191.36` |
| `manawatuinsurance.co.nz` | MX | `manawatuinsurance-co-nz.mail.protection.outlook.com` |

The current MX, SPF, DKIM, DMARC, Microsoft verification and other mail-related records must remain untouched. Do not change name servers.

## Proposed website records at cutover

1. Complete the final business review of the site and Formspree privacy wording. In the repository, change `SITE_MODE` from `preview` to `live`, publish it, and confirm the GitHub Pages build succeeds.
2. In the GitHub repository's **Settings → Pages**, add `www.manawatuinsurance.co.nz` as its custom domain **before DNS changes**. Confirm the generated `CNAME` file and published site. The old domain must still point at WebCanny at this point.
3. Ask the domain administrator to replace the root-domain (`@`) website A answer with these four GitHub Pages A records: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`.
4. Ask the domain administrator to replace the `www` website A record with a CNAME to `upmeetsodhi.github.io` (without the repository name).
5. Enable HTTPS in GitHub Pages once its DNS and certificate checks pass. Confirm root redirects to `www` and both versions serve the new site.

GitHub documents these record values and recommends adding the custom domain in Pages before changing DNS: https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site

## Cutover checks

- Confirm `/`, `/about/`, `/services/`, `/contact/`, `/disclosure/`, `/sitemap/`, `/robots.txt`, and `/sitemap.xml` over HTTPS.
- Confirm the former `/about`, `/services`, `/contact`, and `/sitemap` paths redirect to their slash-suffixed pages.
- Confirm the live build has indexable search settings, page-specific canonical URLs and metadata, structured data, and the existing analytics ID.
- Submit an actual enquiry from the new domain on mobile and desktop; verify receipt in `admin@manawatuinsurance.co.nz`. Desktop and mobile pre-cutover tests already reached that Inbox on 7 December 2026.
- Check that Microsoft 365 mail remains usable and that its DNS records have not changed.
- Keep the former WebCanny answer `174.138.191.36` and its hosting account available for rollback during the launch window.

## Current hold

The public GitHub preview remains `noindex` with a demo form while `SITE_MODE` is `preview`. Do not send the DNS records to be applied until the live build and custom-domain configuration are complete. The old WebCanny site and mail DNS are unchanged. After cutover, leave the old hosting available until the HTTPS, SEO, route and enquiry checks pass; roll the website A/CNAME records back to the recorded old answers if the new site fails.
