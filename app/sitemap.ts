import type { MetadataRoute } from "next";
export default function sitemap(): MetadataRoute.Sitemap {
    return [
      {
        url: 'https://moshaverhosseini.ir/',
        lastModified: new Date(),
        changeFrequency: 'monthly',
        priority: 1,
      },
      {
        url: 'https://moshaverhosseini.ir/contactus',
        lastModified: new Date(),
        changeFrequency: 'monthly',
        priority: 1,
      },
    ]
  }