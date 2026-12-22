/**
 * Distinct photographic covers for the public service catalogue.
 * Prefer CMS-managed images; use slug-specific fallbacks when a record has
 * no uploaded cover. Division-level fallbacks are only a last resort.
 */
const SERVICE_COVER_IMAGES: Record<string, string> = {
  'digital-marketing-strategy':
    'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1000&q=85',
  'brand-identity-positioning':
    'https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=1000&q=85',
  'web-design-development':
    'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1000&q=85',
  'seo-content-marketing':
    'https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?auto=format&fit=crop&w=1000&q=85',
  'paid-advertising-performance-marketing':
    'https://images.unsplash.com/photo-1557838923-2985c318be48?auto=format&fit=crop&w=1000&q=85',
  'business-consulting-growth-advisory':
    'https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1000&q=85',
  'social-media-management':
    'https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?auto=format&fit=crop&w=1000&q=85',
  'data-analytics-reporting':
    'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&q=85',
  'digital-infrastructure-it-support':
    'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1000&q=85',
};

const DIVISION_COVER_IMAGES: Record<string, string> = {
  digital: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1000&q=85',
  business: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1000&q=85',
  people: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1000&q=85',
  community: 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=1000&q=85',
  events: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1000&q=85',
};

export function getServiceCover(service: {
  image?: string | null;
  slug?: string | null;
  division?: string | null;
}): string {
  if (service.image?.trim()) return service.image;

  const slug = service.slug?.trim().toLowerCase();
  if (slug && SERVICE_COVER_IMAGES[slug]) return SERVICE_COVER_IMAGES[slug];

  const division = service.division?.trim().toLowerCase();
  if (division && DIVISION_COVER_IMAGES[division]) {
    return DIVISION_COVER_IMAGES[division];
  }

  return DIVISION_COVER_IMAGES.digital;
}
