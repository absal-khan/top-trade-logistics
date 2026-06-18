import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://toptradelogistics.com';
  const routes = [
    '',
    '/about',
    '/business-sectors',
    '/group-companies',
    '/projects',
    '/contact',
    '/news',
    '/careers',
    '/global-presence',
    '/chairman-message',
    '/corporate-journey',
    '/awards-certifications',
    '/strategic-partners',
    '/testimonials',
    '/privacy-policy',
    '/terms-of-use',
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === '' || route === '/news' ? 'weekly' : 'monthly',
    priority: route === '' ? 1.0 : route === '/privacy-policy' || route === '/terms-of-use' ? 0.3 : 0.8,
  }));
}
