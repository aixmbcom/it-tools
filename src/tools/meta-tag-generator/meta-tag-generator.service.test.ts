import { describe, expect, it } from 'vitest';
import { generateMeta } from './meta-tag-generator.service';

describe('meta-tag-generator', () => {
  describe('generateMeta', () => {
    it('uses content attribute (not value) for og meta tags', () => {
      const result = generateMeta({ title: 'My Title', description: 'My description', type: 'website' });

      expect(result).toContain('<meta property="og:title" content="My Title" />');
      expect(result).toContain('<meta property="og:description" content="My description" />');
      expect(result).toContain('<meta property="og:type" content="website" />');
      expect(result).not.toContain(' value="');
    });

    it('uses content attribute (not value) for twitter meta tags', () => {
      const result = generateMeta(
        { title: 'My Title', twitter: { card: 'summary_large_image' } },
        { generateTwitterCompatibleMeta: true },
      );

      expect(result).toContain('<meta name="twitter:card" content="summary_large_image" />');
      expect(result).toContain('<meta name="twitter:title" content="My Title" />');
      expect(result).not.toContain(' value="');
    });

    it('escapes quotes, ampersands and angle brackets in attribute values', () => {
      const result = generateMeta({ title: 'He said "hi" & <bye>' });

      expect(result).toContain('<meta property="og:title" content="He said &quot;hi&quot; &amp; &lt;bye&gt;" />');
      expect(result).not.toContain('content="He said "hi"');
    });
  });
});
