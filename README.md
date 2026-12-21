# Net Working Sansar

## Local development

```sh
npm install
npm run dev
```

## Production build

Copy `.env.example` to `.env` and set `SITE_URL` to the public site origin, for example `https://example.com`. Do not include a path or trailing slash.

```sh
npm run build
npm run preview
```

The build pre-renders each page into `dist/`, including its page-specific title, description, canonical URL, Open Graph and Twitter/X metadata, and structured data. The shared social preview image (`public/og-net-working-sansar.png`) and favicon (`public/favicon.png`) are copied into `dist/` as public assets. It also writes `robots.txt` and `sitemap.xml` when `SITE_URL` is configured. Deploy the contents of `dist/` to a static host that serves each directory's `index.html` and the generated `404.html`.

The page copy is starter content. Before launch, replace any sample testimonials and confirm service descriptions and contact details are accurate.
