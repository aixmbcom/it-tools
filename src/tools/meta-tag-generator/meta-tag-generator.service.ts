// Local replacement for @it-tools/oggen (MIT, https://github.com/CorentinTh/oggen).
// The upstream package (latest 1.3.0) emits `<meta property="og:title" value="..." />`,
// but the HTML attribute must be `content`, not `value`, so the generated tags were
// ignored by crawlers. This keeps the same behaviour with `content` for both
// og (property=) and twitter (name=) meta tags.

type MetadataValue = boolean | string | Date | number;

interface MetadataConfig {
  [key: string]: MetadataValue | MetadataValue[] | MetadataConfig
}

interface MetadataFlat {
  key: string
  value: string
}

const twitterCompatibility: Record<string, string> = {
  'og:description': 'twitter:description',
  'og:title': 'twitter:title',
  'og:image': 'twitter:image',
  'og:image:url': 'twitter:image',
  'og:image:alt': 'twitter:image:alt',
};

function pickTwitterCompatibleMetadata({
  existingMeta,
  twitterMeta,
}: {
  existingMeta: MetadataFlat[]
  twitterMeta: MetadataFlat[]
}): MetadataFlat[] {
  return existingMeta
    .filter(({ key }) => key in twitterCompatibility && twitterMeta.find(tm => tm.key === twitterCompatibility[key]) === undefined)
    .map(({ key, value }) => ({ key: twitterCompatibility[key] ?? key, value }));
}

function isObject(v: unknown): v is Record<string, unknown> {
  return typeof v === 'object' && !Array.isArray(v) && v !== null && !(v instanceof Date);
}

const toSnakeCase = (s: string) => s.split(':').map(toSnakeCaseStrict).join(':');

function toSnakeCaseStrict(s: string) {
  return s
    .match(/[A-Z]{2,}(?=[A-Z][a-z]+[0-9]*|\b)|[A-Z]?[a-z]+[0-9]*|[A-Z]|[0-9]+/g)
    ?.map(x => x.toLowerCase())
    .join('_') ?? '';
}

function stringifyValue(value: MetadataValue): string {
  if (value instanceof Date) {
    return value.toISOString();
  }
  return String(value);
}

function flattenMetadata(metadata: MetadataConfig | undefined, { separator = ':', basePrefix = '' } = {}): MetadataFlat[] {
  const acc: MetadataFlat[] = [];

  const walk = (node: unknown, prefix = ''): void => {
    if (node === undefined || node === '') {
      return;
    }

    if (isObject(node)) {
      for (const [key, value] of Object.entries(node)) {
        const prefixedKey = [prefix, toSnakeCase(key)].filter(Boolean).join(separator);
        walk(value, prefixedKey);
      }
    }
    else if (Array.isArray(node)) {
      for (const value of node) {
        walk(value, prefix);
      }
    }
    else {
      acc.push({ key: prefix, value: stringifyValue(node as MetadataValue) });
    }
  };

  walk(metadata, basePrefix);

  return acc;
}

function escapeAttributeValue(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function metaToString({ flatMetadata: { key, value }, type }: { flatMetadata: MetadataFlat; type: string }): string {
  return `<meta ${type.trim()}="${escapeAttributeValue(key.trim())}" content="${escapeAttributeValue(value.trim())}" />`;
}

function generateMetaForType({
  title,
  flatMetadata,
  type,
}: {
  title: string
  flatMetadata: MetadataFlat[]
  type: string
}): string[] {
  if (flatMetadata.length === 0) {
    return [];
  }
  return [`<!-- ${title} -->`, ...flatMetadata.map(flat => metaToString({ flatMetadata: flat, type }))];
}

export function generateMeta(
  { twitter: twitterMetadataRaw, ...ogMetadataRaw }: MetadataConfig & { twitter?: MetadataConfig },
  {
    indentation = 0,
    indentWith = '  ',
    generateTwitterCompatibleMeta = false,
  }: { indentation?: number; indentWith?: string; generateTwitterCompatibleMeta?: boolean } = {},
): string {
  const ogMetadataFlat = flattenMetadata(ogMetadataRaw, { basePrefix: 'og' });
  const twitterMetadataFlat = flattenMetadata(twitterMetadataRaw, { basePrefix: 'twitter' });

  const metaStringGroups = [
    generateMetaForType({
      title: 'og meta',
      flatMetadata: ogMetadataFlat,
      type: 'property',
    }),
    generateMetaForType({
      title: 'twitter meta',
      flatMetadata: [
        ...twitterMetadataFlat,
        ...(generateTwitterCompatibleMeta
          ? pickTwitterCompatibleMetadata({ existingMeta: ogMetadataFlat, twitterMeta: twitterMetadataFlat })
          : []),
      ],
      type: 'name',
    }),
  ];

  const metaGroups = metaStringGroups
    .filter(group => group && group.length > 0)
    .map(group => group.map(str => indentWith.repeat(indentation) + str).join('\n'));

  return metaGroups.join('\n\n');
}
