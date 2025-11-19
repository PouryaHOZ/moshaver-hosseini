import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
<<<<<<< Updated upstream
    return [
      {
        url: 'https://moshaverhosseini.ir/',
        lastModified: new Date(),
        changeFrequency: 'monthly',
        priority: 1,
      },
    ]
  }
=======
  const baseUrl = 'https://moshaverhosseini.ir';
  const currentDate = new Date();
  
  return [
    {
      url: baseUrl,
      lastModified: currentDate,
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: `${baseUrl}/contactus`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
  ]
}
>>>>>>> Stashed changes
