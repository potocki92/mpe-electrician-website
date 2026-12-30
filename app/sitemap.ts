import { MetadataRoute } from "next";

import { siteConfig } from "@/lib/metadata";

export default function sitemap(): MetadataRoute.Sitemap {

  return [
    {
      url: siteConfig.url,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${siteConfig.url}/polityka-prywatnosci`,
      changeFrequency: "yearly",
      priority: 0.2,
    },
  ];
}
