import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createServer, loadEnv } from "vite";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outputDirectory = path.join(root, "dist");
const environment = loadEnv("production", root, "");
const configuredSiteUrl = process.env.SITE_URL || environment.SITE_URL;
const siteUrl = configuredSiteUrl ? new URL(configuredSiteUrl) : null;
if (
  siteUrl &&
  (!["https:", "http:"].includes(siteUrl.protocol) ||
    siteUrl.pathname !== "/" ||
    siteUrl.search ||
    siteUrl.hash)
) {
  throw new Error("SITE_URL must be an origin such as https://example.com");
}
const shell = await readFile(path.join(outputDirectory, "index.html"), "utf8");
const manifest = JSON.parse(
  await readFile(path.join(outputDirectory, ".vite", "manifest.json"), "utf8"),
);
const assetPaths = Object.entries(manifest)
  .filter(([, entry]) => entry.src && entry.file && !entry.isEntry)
  .map(([key, entry]) => [entry.src, `/${entry.file}`]);
const server = await createServer({
  configFile: path.join(root, "vite.config.js"),
  root,
  appType: "custom",
  server: { middlewareMode: true, hmr: false },
});

function escapeHtml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function replaceAssetUrls(html) {
  return assetPaths.reduce((result, [source, builtPath]) => {
    const fileName = source.split("/").at(-1);
    const candidates = [
      `/${source}`,
      `/${encodeURI(source)}`,
      `/${fileName}`,
      `/${encodeURIComponent(fileName)}`,
    ];
    return candidates.reduce(
      (output, candidate) => output.replaceAll(candidate, builtPath),
      result,
    );
  }, html);
}

function getBuiltAssetPath(source) {
  return assetPaths.find(([manifestSource]) => manifestSource.endsWith(source))?.[1];
}

function createStructuredData(route, routePath, canonicalUrl, siteOrigin, services) {
  if (!canonicalUrl || !siteOrigin) return null;

  const organizationId = `${siteOrigin}/#organization`;
  const logoPath = getBuiltAssetPath("assets/network-sansar-logo.png");
  const organization = {
    "@type": "Organization",
    "@id": organizationId,
    name: "Net Working Sansar",
    url: siteOrigin,
    email: "sansarnetworking@gmail.com",
    telephone: ["+9779845150490", "+9779849102823"],
    ...(logoPath ? { logo: `${siteOrigin}${logoPath}` } : {}),
    address: {
      "@type": "PostalAddress",
      streetAddress: "Gaindakot-2, near Namuna Boarding School",
      addressLocality: "Gaindakot",
      addressRegion: "Nawalparasi",
      addressCountry: "NP",
    },
  };
  const graph = [organization];

  if (routePath === "/") {
    graph.push({
      "@type": "WebSite",
      "@id": `${siteOrigin}/#website`,
      name: "Net Working Sansar",
      url: siteOrigin,
      publisher: { "@id": organizationId },
    });
  }

  const service = route.page === "service" ? services[route.serviceIndex] : null;
  if (service) {
    graph.push({
      "@type": "Service",
      name: service.title,
      description: service.description,
      url: canonicalUrl,
      provider: { "@id": organizationId },
    });
  }

  if (routePath !== "/") {
    const breadcrumbs = [{ label: "Home", url: siteOrigin }];
    if (route.page === "service") {
      breadcrumbs.push(
        { label: "Services", url: `${siteOrigin}/services/` },
        { label: service.title, url: canonicalUrl },
      );
    } else {
      const labelByPage = {
        about: "About Us",
        services: "Services",
        contact: "Contact",
      };
      breadcrumbs.push({ label: labelByPage[route.page], url: canonicalUrl });
    }

    graph.push({
      "@type": "BreadcrumbList",
      itemListElement: breadcrumbs.map((breadcrumb, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: breadcrumb.label,
        item: breadcrumb.url,
      })),
    });
  }

  return { "@context": "https://schema.org", "@graph": graph };
}

function createPageMetadata(
  route,
  routePath,
  siteOrigin,
  { indexable = true, services = [] } = {},
) {
  const url = siteOrigin ? `${siteOrigin}${routePath}` : null;
  const tags = [
    `<meta name="robots" content="${indexable ? "index, follow" : "noindex, nofollow"}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="Net Working Sansar" />`,
    `<meta property="og:title" content="${escapeHtml(route.title)}" />`,
    `<meta property="og:description" content="${escapeHtml(route.description)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeHtml(route.title)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(route.description)}" />`,
  ];

  if (url && indexable) {
    tags.push(`<link rel="canonical" href="${escapeHtml(url)}" />`);
    tags.push(`<meta property="og:url" content="${escapeHtml(url)}" />`);
  }
  if (siteOrigin) {
    const imageUrl = `${siteOrigin}/og-net-working-sansar.png`;
    tags.push(
      `<meta property="og:image" content="${imageUrl}" />`,
      `<meta property="og:image:secure_url" content="${imageUrl}" />`,
      '<meta property="og:image:type" content="image/png" />',
      '<meta property="og:image:width" content="1200" />',
      '<meta property="og:image:height" content="630" />',
      '<meta property="og:image:alt" content="Net Working Sansar — Your Digital Success Partner" />',
      `<meta name="twitter:image" content="${imageUrl}" />`,
      '<meta name="twitter:image:alt" content="Net Working Sansar — Your Digital Success Partner" />',
    );
  }

  const structuredData = indexable
    ? createStructuredData(route, routePath, url, siteOrigin, services)
    : null;
  if (structuredData) {
    const serializedData = JSON.stringify(structuredData).replaceAll("<", "\\u003c");
    tags.push(`<script type="application/ld+json">${serializedData}</script>`);
  }

  return tags.join("\n    ");
}

try {
  const { default: App, routes, services } = await server.ssrLoadModule("/src/App.jsx");

  for (const [routePath, route] of Object.entries(routes)) {
    const markup = renderToString(createElement(App, { path: routePath }));
    let html = shell
      .replace("<!--app-html-->", markup)
      .replace(
        /<title>.*?<\/title>/s,
        `<title>${escapeHtml(route.title)}</title>`,
      )
      .replace(
        /<meta name="description" content=".*?"\s*\/>/s,
        `<meta name="description" content="${escapeHtml(route.description)}" />`,
      )
      .replace(
        /<!-- page-meta-start -->[\s\S]*?<!-- page-meta-end -->/,
        createPageMetadata(route, routePath, siteUrl?.origin, { services }),
      );

    html = replaceAssetUrls(html);
    if (routePath === "/") {
      const heroBackgroundPath = getBuiltAssetPath("assets/hero-background.webp");
      if (!heroBackgroundPath) {
        throw new Error("Could not find the built hero background asset");
      }
      html = html.replace(
        "<!-- hero-background-preload -->",
        `<link rel="preload" as="image" href="${heroBackgroundPath}" fetchpriority="high" />`,
      );
    } else {
      html = html.replace("<!-- hero-background-preload -->", "");
    }
    const pageDirectory =
      routePath === "/"
        ? outputDirectory
        : path.join(outputDirectory, ...routePath.split("/").filter(Boolean));
    await mkdir(pageDirectory, { recursive: true });
    await writeFile(path.join(pageDirectory, "index.html"), html);
  }

  const robotsLines = ["User-agent: *", "Allow: /"];
  if (siteUrl) {
    const sitemap = `${siteUrl.origin}/sitemap.xml`;
    robotsLines.push(`Sitemap: ${sitemap}`);
    const sitemapEntries = Object.keys(routes)
      .map((routePath) => `  <url><loc>${escapeHtml(`${siteUrl.origin}${routePath}`)}</loc></url>`)
      .join("\n");
    const sitemapXml = [
      '<?xml version="1.0" encoding="UTF-8"?>',
      '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
      sitemapEntries,
      "</urlset>",
      "",
    ].join("\n");
    await writeFile(path.join(outputDirectory, "sitemap.xml"), sitemapXml);
  } else {
    console.warn("SITE_URL is not set; canonical URLs and sitemap.xml were skipped.");
  }
  await writeFile(path.join(outputDirectory, "robots.txt"), `${robotsLines.join("\n")}\n`);

  const notFoundRoute = {
    title: "Page Not Found | Net Working Sansar",
    description: "The requested Net Working Sansar page could not be found.",
    page: "not-found",
  };
  const notFoundMarkup = renderToString(createElement(App, { path: "/404/" }));
  const notFoundHtml = replaceAssetUrls(
    shell
      .replace("<!--app-html-->", notFoundMarkup)
      .replace(
        /<title>.*?<\/title>/s,
        `<title>${escapeHtml(notFoundRoute.title)}</title>`,
      )
      .replace(
        /<meta name="description" content=".*?"\s*\/>/s,
        `<meta name="description" content="${escapeHtml(notFoundRoute.description)}" />`,
      )
      .replace(
        /<!-- page-meta-start -->[\s\S]*?<!-- page-meta-end -->/,
        createPageMetadata(notFoundRoute, "/404/", siteUrl?.origin, { indexable: false, services }),
      ),
  );
  await writeFile(path.join(outputDirectory, "404.html"), notFoundHtml);
} finally {
  await server.close();
}
