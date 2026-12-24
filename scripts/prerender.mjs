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
if (!configuredSiteUrl) {
  throw new Error("SITE_URL is required to generate production SEO metadata and sitemap.xml");
}
const siteUrl = new URL(configuredSiteUrl);
if (
  siteUrl.protocol !== "https:" ||
  siteUrl.pathname !== "/" ||
  siteUrl.search ||
  siteUrl.hash
) {
  throw new Error("SITE_URL must be an HTTPS origin such as https://example.com");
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

function createStructuredData(
  route,
  routePath,
  canonicalUrl,
  siteOrigin,
  services,
  productModules = [],
  { productFaqs = [], servicesPageFaqs = [] } = {},
) {
  if (!canonicalUrl || !siteOrigin) return null;

  const organizationId = `${siteOrigin}/#organization`;
  const websiteId = `${siteOrigin}/#website`;
  const softwareId = `${siteOrigin}/products/#consultancy-project-cms`;
  const logoPath = getBuiltAssetPath("assets/network-sansar-logo.png");
  const organization = {
    "@type": ["Organization", "ProfessionalService"],
    "@id": organizationId,
    name: "Net Working Sansar",
    alternateName: "Network Sansar",
    url: siteOrigin,
    email: "sansarnetworking@gmail.com",
    telephone: ["+9779845150490", "+9779849102823"],
    areaServed: ["NP", "Global"],
    knowsAbout: [
      "Full-Stack Web Development",
      "AI Based Digital Solutions",
      "Cloud Computing and DevOps",
      "Mobile App Development",
      "UI/UX Design",
      "IT Consulting",
      "Consultancy Management System (CMS)",
    ],
    sameAs: ["https://www.facebook.com/people/Network-Sansar/61579695418458/"],
    ...(logoPath
      ? {
          logo: {
            "@type": "ImageObject",
            url: `${siteOrigin}${logoPath}`,
            width: 4161,
            height: 746,
          },
        }
      : {}),
    address: {
      "@type": "PostalAddress",
      streetAddress: "Gaindakot-2, near Namuna Boarding School",
      addressLocality: "Gaindakot",
      addressRegion: "Nawalparasi",
      addressCountry: "NP",
    },
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "sales",
        telephone: "+9779845150490",
        email: "sansarnetworking@gmail.com",
        availableLanguage: ["English", "Nepali"],
      },
    ],
  };

  const website = {
    "@type": "WebSite",
    "@id": websiteId,
    name: "Net Working Sansar",
    url: siteOrigin,
    publisher: { "@id": organizationId },
  };

  const pageTypeByRoute = {
    home: "WebPage",
    about: "AboutPage",
    products: "CollectionPage",
    services: "CollectionPage",
    service: "WebPage",
    contact: "ContactPage",
  };

  const webPage = {
    "@type": pageTypeByRoute[route.page] ?? "WebPage",
    "@id": `${canonicalUrl}#webpage`,
    url: canonicalUrl,
    name: route.title,
    description: route.description,
    inLanguage: "en",
    isPartOf: { "@id": websiteId },
    about: { "@id": organizationId },
  };

  const graph = [organization, website, webPage];

  if (routePath === "/" || route.page === "products") {
    graph.push({
      "@type": "SoftwareApplication",
      "@id": softwareId,
      name: "Consultancy Project CMS",
      alternateName: "Consultancy Management System",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      url: "https://consultancy-project-cms.pages.dev/",
      description:
        "White-label Consultancy Management System (CMS) for education, immigration, and advisory teams covering visitor intake, student enrollments, exam tracking, multi-stage visa pipelines, payments, and one-click Excel reports.",
      featureList: productModules.map((mod) => mod.title),
      creator: { "@id": organizationId },
      publisher: { "@id": organizationId },
    });
  }

  if (route.page === "services") {
    graph.push({
      "@type": "ItemList",
      name: "Net Working Sansar IT Services",
      itemListElement: services.map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: item.title,
        url: `${siteOrigin}${item.href}`,
      })),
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
      areaServed: ["NP", "Global"],
    });
  }

  let faqs = null;
  if (route.page === "products" && productFaqs.length) {
    faqs = productFaqs;
  } else if (route.page === "services" && servicesPageFaqs.length) {
    faqs = servicesPageFaqs;
  } else if (service?.faqs?.length) {
    faqs = service.faqs;
  }

  if (faqs) {
    graph.push({
      "@type": "FAQPage",
      "@id": `${canonicalUrl}#faq`,
      mainEntity: faqs.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.a,
        },
      })),
    });
  }

  if (routePath !== "/") {
    const breadcrumbs = [{ label: "Home", url: `${siteOrigin}/` }];
    if (route.page === "service") {
      breadcrumbs.push(
        { label: "Services", url: `${siteOrigin}/services/` },
        { label: service.title, url: canonicalUrl },
      );
    } else {
      const labelByPage = {
        about: "About Us",
        products: "Products",
        services: "Services",
        contact: "Contact",
      };
      breadcrumbs.push({ label: labelByPage[route.page], url: canonicalUrl });
    }

    const breadcrumbId = `${canonicalUrl}#breadcrumb`;
    webPage.breadcrumb = { "@id": breadcrumbId };
    graph.push({
      "@type": "BreadcrumbList",
      "@id": breadcrumbId,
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
  { indexable = true, services = [], productModules = [], productFaqs = [], servicesPageFaqs = [] } = {},
) {
  const url = siteOrigin ? `${siteOrigin}${routePath}` : null;
  const tags = [
    `<meta name="robots" content="${indexable ? "index, follow, max-image-preview:large, max-snippet:-1" : "noindex, nofollow"}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:locale" content="en_US" />`,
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
    ? createStructuredData(route, routePath, url, siteOrigin, services, productModules, {
        productFaqs,
        servicesPageFaqs,
      })
    : null;
  if (structuredData) {
    const serializedData = JSON.stringify(structuredData).replaceAll("<", "\\u003c");
    tags.push(`<script type="application/ld+json">${serializedData}</script>`);
  }

  return tags.join("\n    ");
}

try {
  const {
    default: App,
    routes,
    services,
    productModules,
    productFaqs,
    servicesPageFaqs,
  } = await server.ssrLoadModule("/src/App.jsx");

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
        createPageMetadata(route, routePath, siteUrl?.origin, {
          services,
          productModules,
          productFaqs,
          servicesPageFaqs,
        }),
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

  const lastmod = new Date().toISOString().slice(0, 10);
  const sitemap = `${siteUrl.origin}/sitemap.xml`;
  const robotsLines = ["User-agent: *", "Allow: /", `Sitemap: ${sitemap}`];
  const sitemapEntries = Object.keys(routes)
    .map(
      (routePath) =>
        `  <url>\n    <loc>${escapeHtml(`${siteUrl.origin}${routePath}`)}</loc>\n    <lastmod>${lastmod}</lastmod>\n  </url>`,
    )
    .join("\n");
  const sitemapXml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    sitemapEntries,
    "</urlset>",
    "",
  ].join("\n");
  await writeFile(path.join(outputDirectory, "sitemap.xml"), sitemapXml);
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
      .replace("<!-- hero-background-preload -->", "")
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
        createPageMetadata(notFoundRoute, "/404/", siteUrl?.origin, {
          indexable: false,
          services,
          productModules,
        }),
      ),
  );
  await writeFile(path.join(outputDirectory, "404.html"), notFoundHtml);
} finally {
  await server.close();
}
