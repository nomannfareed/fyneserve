# fyneserve.com

Static multi-page site. No build step. Drop these files in the repo root and Vercel serves them as-is.

## Structure

```
index.html                  Home
ac-services/                Hub: Air Conditioning
electrical/                 Hub: Electrical
plumbing/                   Hub: Plumbing
solar/                      Hub: Solar

ac-repair-islamabad/        Money pages (one per query cluster)
ac-service-gas-refill/
ac-installation-islamabad/
refrigerator-repair-islamabad/
home-wiring-islamabad/
electrician-bahria-town/
plumber-islamabad/
solar-installation-islamabad/

pricing/                    Central price list
ac-gas-filling-price-islamabad/     Cost guides
ac-installation-cost-islamabad/
solar-system-price-islamabad/

areas/                      Index + 7 area pages
about/  contact/

sitemap.xml  robots.txt
assets/css/site.css   assets/js/site.js   assets/img/*
```

## Deploying

1. Copy everything into the repo root, commit, push. Vercel picks it up.
2. No framework, no `vercel.json` needed. Folder + `index.html` gives clean URLs like `/ac-repair-islamabad/`.
3. Submit `https://fyneserve.com/sitemap.xml` in Search Console after deploy.

## Still to do (needs your input, not code)

- **og-cover.jpg** — every page references `/assets/img/og-cover.jpg` for social previews. Add a 1200x630 image at that path.
- **Geo coordinates** — the LocalBusiness schema has no `geo` block on purpose. Open your Google Business Profile, copy the exact lat/long of your pin, and add it. Guessed coordinates are worse than none.
- **Real photos** — current images are foreign stock (European sockets, a Toshiba product render). Replace with photos from your own jobs. Keep the same filenames in `assets/img/` and nothing else needs changing.
- **Reviews** — no testimonials anywhere, because inventing them is fraud and Google penalises it. Once you have real Google reviews, they go on `/about/` and `/contact/`.
- **Gas refill rates** — the gas filling guide explains the process but quotes "after leak test". If you publish your actual per-kg rates for R22, R32 and R410A, that page gets much stronger.
- **Plumbing prices** — same. Everything is "quoted on site". A starting price for common jobs (geyser repair, drain clearing) would help it rank.

## Editing

Pages are generated, but the output is plain HTML. Edit the HTML directly for small changes.
`assets/css/site.css` is shared by every page. `assets/js/site.js` handles the mobile drawer,
FAQ accordion, scroll reveal and the weather widget.
