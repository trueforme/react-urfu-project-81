export type AttributeValue = string | number;
export type Attributes = Readonly<Record<string, AttributeValue>>;

export function snapshotAttributes(attributes: Readonly<Record<string, unknown>>): Attributes {
  if (attributes === null || typeof attributes !== 'object' || Array.isArray(attributes)) {
    throw new TypeError('HTML attributes must be an object.');
  }

  const entries = Object.entries<unknown>(attributes).map(([name, value]) => {
    if (typeof value !== 'string' && typeof value !== 'number') {
      throw new TypeError(`Attribute '${name}' must be a string or a number.`);
    }
    return [name, value] as const;
  });

  return Object.freeze(Object.fromEntries(entries));
}
