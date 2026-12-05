import { companyData } from 'pages/landing/config/company-data';

import type { MetadataRoute } from 'next';

export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
    },
    host: companyData.url,
    sitemap: `${companyData.url}/sitemap.xml`,
  };
}
