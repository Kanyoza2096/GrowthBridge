'use client';
import React from 'react';
import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { StaggerGroup, StaggerItem } from '@/components/shared/motion/Reveal';
import { Skeleton } from '@/components/ui/Skeleton';
import { PublicEmptyState } from '@/components/shared/PublicEmptyState';
import { useBlogPosts } from '@/lib/api/hooks/useBlogPosts';
import { formatDate } from '@/lib/utils';

export function LatestInsights() {
  const { data: posts, isLoading } = useBlogPosts();
  const latestPosts = (posts || []).filter((post) => post.status === 'published')
    .sort((a, b) => new Date(b.publishedAt || 0).getTime() - new Date(a.publishedAt || 0).getTime()).slice(0, 3);

  return (
    <section className="public-section py-20 sm:py-24 bg-[var(--surface-soft)] relative">
      <Container size="lg">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <SectionHeading badge="Knowledge Hub" badgeVariant="orange" title="Latest Insights & Articles"
            subtitle="Practical perspectives on technology, digital skills, entrepreneurship and stronger communities."
            align="left" className="mb-0 max-w-2xl" />
          <Link href="/blog" className="mt-6 md:mt-0"><Button variant="outline" size="md">Explore All Articles</Button></Link>
        </div>
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">{[1, 2, 3].map((item) => <Skeleton key={item} className="h-[26rem] w-full" />)}</div>
        ) : latestPosts.length === 0 ? (
          <PublicEmptyState title="New insights are on the way" description="Our latest articles and practical resources will appear here when published." />
        ) : (
          <StaggerGroup className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
            {latestPosts.map((post, index) => (
              <StaggerItem key={post.id} index={index} staggerMs={95} duration={640} distance={16}>
                <Card variant="glass" hoverEffect className="h-full flex flex-col group p-0">
                  <Link href={`/blog/${post.slug}`} className="block relative overflow-hidden aspect-[16/10] bg-gradient-brand" aria-label={`Read ${post.title}`}>
                    {post.image ? <img src={post.image} alt={post.title} loading="lazy" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" /> :
                      <div className="absolute inset-0 flex items-center justify-center text-white/80 text-sm font-semibold">GrowthBridge Insights</div>}
                  </Link>
                  <div className="p-5 sm:p-6 flex flex-col flex-1">
                    <div className="flex items-center justify-between gap-3 mb-3">
                      <Badge variant="green" className="text-[10px]">{post.category.replace('-', ' ').toUpperCase()}</Badge>
                      <span className="text-[11px] text-[var(--text-tertiary)]">{post.readTime} min read</span>
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold text-[var(--text-primary)] leading-snug group-hover:text-[var(--text-accent)] transition-colors"><Link href={`/blog/${post.slug}`}>{post.title}</Link></h3>
                    <p className="mt-3 text-sm text-[var(--text-secondary)] leading-relaxed line-clamp-3">{post.excerpt}</p>
                    <div className="mt-auto pt-5 flex items-center justify-between gap-3">
                      <span className="text-xs text-[var(--text-tertiary)]">{post.publishedAt ? formatDate(post.publishedAt) : 'Recently published'}</span>
                      <Link href={`/blog/${post.slug}`} className="text-xs font-bold text-[var(--text-link)] hover:text-[var(--text-link-hover)] whitespace-nowrap">Read article →</Link>
                    </div>
                  </div>
                </Card>
              </StaggerItem>
            ))}
          </StaggerGroup>
        )}
      </Container>
    </section>
  );
}
