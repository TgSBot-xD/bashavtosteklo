import { MetadataRoute } from 'next';

import { companyData } from 'pages/landing/config/company-data';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${companyData.url}/`,
      changeFrequency: 'monthly',
      priority: 1,
    },
  ];
}
