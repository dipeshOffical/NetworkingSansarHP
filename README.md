# Net Working Sansar

## Local development

```sh
npm install
npm run dev
```

## Production build

The production build reads `SITE_URL` from `.env.production`, set to `https://www.networkingsansar.com`. For a different deployment, set `SITE_URL` to its HTTPS origin without a path or trailing slash. The build fails if no valid production origin is configured.

```sh
npm run build
npm run preview
```

The build pre-renders each page into `dist/`, including its page-specific title, description, canonical URL, Open Graph and Twitter/X metadata, and structured data. It writes `robots.txt` with the sitemap URL and generates a valid `sitemap.xml` on every production build. `wrangler.jsonc` configures Cloudflare Workers Static Assets to serve `dist/` and use the generated `404.html` for missing routes. The `_headers` file sets the sitemap MIME type.

To build and deploy to Cloudflare Workers when ready, run `npm run build` followed by `npx wrangler@4.100.0 deploy`. This configuration does not set a custom domain or route.

The shared social preview image (`public/og-net-working-sansar.png`) and favicon (`public/favicon.png`) are copied into `dist/` as public assets.

The page copy is starter content. Before launch, replace any sample testimonials and confirm service descriptions and contact details are accurate.
