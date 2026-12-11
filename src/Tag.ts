const voidTags = new Set([
  'area',
  'base',
  'br',
  'col',
  'embed',
  'hr',
  'img',
  'input',
  'link',
  'meta',
  'source',
  'track',
  'wbr',
]);

type Attributes = Readonly<Record<string, string | number>>;

function escapeAttribute(value: string | number): string {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

export default class Tag {
  constructor(
    private readonly name: string,
    private readonly attributes: Attributes = {},
    // This is HTML, not plain text: it can contain already-rendered child tags.
    private readonly innerHtml = '',
  ) {}

  toString(): string {
    const attributes = Object.entries(this.attributes).map(
      ([name, value]) => `${name}="${escapeAttribute(value)}"`,
    );
    const openingTag = `<${[this.name, ...attributes].join(' ')}>`;

    return voidTags.has(this.name.toLowerCase())
      ? openingTag
      : `${openingTag}${this.innerHtml}</${this.name}>`;
  }
}
