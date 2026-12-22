import React from 'react';
import { describe, expect, it } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import { AnimatedText } from '@/components/shared/motion/AnimatedText';
import { StaggerItem } from '@/components/shared/motion/Reveal';

describe('shared motion primitives', () => {
  it('calculates deterministic stagger delays for hero and card sequences', () => {
    const markup = renderToStaticMarkup(
      <StaggerItem index={2} staggerMs={85} delay={35} duration={620}>
        <span>Service card</span>
      </StaggerItem>
    );

    expect(markup).toMatch(/--gb-reveal-delay:\s*205ms/);
    expect(markup).toMatch(/--gb-reveal-duration:\s*620ms/);
    expect(markup).toContain('Service card');
  });

  it('keeps animated heading text available as one accessible label', () => {
    const markup = renderToStaticMarkup(
      <AnimatedText text="Youth Skills. Digital Solutions." as="h1" />
    );

    expect(markup).toContain('aria-label="Youth Skills. Digital Solutions."');
    expect(markup).toContain('aria-hidden="true"');
    expect(markup).toContain('data-gb-word');
  });
});
