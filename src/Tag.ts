import type { Attributes, AttributeValue } from './attributes.js';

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

function escapeAttribute(value: AttributeValue): string {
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
