import { describe, expect, it, vi } from 'vitest';
import type { Service } from '@/lib/types/service';
import {
  DIVISION_SERVICES,
  resolvePublicServiceBySlug,
} from '@/lib/constants/service-divisions';

const expectedDivisions = [
  { slug: 'digital', title: 'Growthbridge Digital' },
  { slug: 'business', title: 'Growthbridge Business' },
  { slug: 'people', title: 'Growthbridge People' },
  { slug: 'community', title: 'Growthbridge Community' },
  { slug: 'events', title: 'Growthbridge Events' },
];

describe('public service division routes', () => {
  it('defines all five divisions in the same order as the site navigation', () => {
    expect(
      DIVISION_SERVICES.map(({ slug }) => slug)
    ).toEqual(expectedDivisions.map(({ slug }) => slug));
  });

  it.each(expectedDivisions)('resolves /services/$slug from the division catalogue', async ({ slug, title }) => {
    const catalogueLookup = vi.fn(async () => null);

    const service = await resolvePublicServiceBySlug(slug, catalogueLookup);

    expect(service?.slug).toBe(slug);
    expect(service?.title).toBe(title);
    expect(service?.status).toBe('published');
    expect(catalogueLookup).not.toHaveBeenCalled();
  });

  it('falls back to the Supabase catalogue for individual service slugs', async () => {
    const catalogueService: Service = {
      id: 'catalogue-service',
      slug: 'digital-marketing-strategy',
      title: 'Digital Marketing Strategy',
      division: 'business',
      tagline: '',
      description: 'A catalogue service.',
      icon: 'Code',
      color: 'blue',
      features: [],
      benefits: [],
      process: [],
      order: 1,
      status: 'published',
    };
    const catalogueLookup = vi.fn(async () => catalogueService);

    const service = await resolvePublicServiceBySlug(
      'digital-marketing-strategy',
      catalogueLookup
    );

    expect(service).toBe(catalogueService);
    expect(catalogueLookup).toHaveBeenCalledOnce();
    expect(catalogueLookup).toHaveBeenCalledWith('digital-marketing-strategy');
  });

  it('preserves a not-found result for unknown service slugs', async () => {
    const catalogueLookup = vi.fn(async () => null);

    const service = await resolvePublicServiceBySlug('not-a-real-service', catalogueLookup);

    expect(service).toBeNull();
    expect(catalogueLookup).toHaveBeenCalledWith('not-a-real-service');
  });
});
