/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://www.mindversa.dev",
  generateRobotsTxt: true,
  generateIndexSitemap: false,
  changefreq: "weekly",
  priority: 0.7,
  exclude: [
    "/icon.svg",
    "/icon",
    "/opengraph-image",
    "/opengraph-image.jpg",
    "/apple-icon",
    "/robots.txt",
    "/sitemap.xml",
  ],
  robotsTxtOptions: {
    policies: [{ userAgent: "*", allow: "/" }],
    additionalSitemaps: [],
  },
  transform: async (config, path) => {
    // Prefer homepage / blog over legal pages
    let priority = 0.7;
    if (path === "/") priority = 1.0;
    else if (path === "/blog") priority = 0.9;
    else if (path.startsWith("/blog/")) priority = 0.8;
    else if (path === "/privacy" || path === "/terms") priority = 0.3;

    return {
      loc: path,
      changefreq: config.changefreq,
      priority,
      lastmod: config.autoLastmod ? new Date().toISOString() : undefined,
    };
  },
};
