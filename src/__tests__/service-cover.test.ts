import { describe, expect, it } from 'vitest';
import { getServiceCover } from '@/lib/utils/service-cover';

const catalogueSlugs = [
  'digital-marketing-strategy',
  'brand-identity-positioning',
  'web-design-development',
  'seo-content-marketing',
  'paid-advertising-performance-marketing',
  'business-consulting-growth-advisory',
  'social-media-management',
  'data-analytics-reporting',
  'digital-infrastructure-it-support',
];

describe('homepage service cover selection', () => {
  it('assigns a distinct fallback cover to every current published service slug', () => {
    const covers = catalogueSlugs.map((slug) => getServiceCover({ slug, division: 'Marketing' }));
    expect(new Set(covers).size).toBe(catalogueSlugs.length);
  });

  it('prefers an uploaded CMS cover over its fallback', () => {
    const uploadedCover = 'https://example.com/service-cover.webp';
    expect(
      getServiceCover({
        image: uploadedCover,
        slug: 'digital-marketing-strategy',
        division: 'Marketing',
      })
    ).toBe(uploadedCover);
  });

  it('uses a division fallback for a service without a known slug', () => {
    expect(getServiceCover({ slug: 'new-service', division: 'business' })).toContain(
      'photo-1521737711867-e3b97375f902'
    );
  });

  it('uses a safe digital fallback for unknown division values', () => {
    expect(getServiceCover({ slug: 'new-service', division: 'Technology & Infrastructure' })).toContain(
      'photo-1518770660439-4636190af475'
    );
  });
});
