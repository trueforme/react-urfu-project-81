import Tag from './Tag.js';

type InputOptions = Readonly<Record<string, string | number>> & {
  as?: 'input' | 'textarea';
};

function escapeText(value: string): string {
  return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
}

export default class FormBuilder {
  #fields: Tag[] = [];

  constructor(private readonly template: object) {}

  input(name: string, { as = 'input', ...attributes }: InputOptions = {}): void {
    if (!Object.hasOwn(this.template, name)) {
      throw new Error(`Field '${name}' does not exist in the template.`);
    }

    const value = String((this.template as Record<string, unknown>)[name] ?? '');
    const field =
      as === 'textarea'
        ? new Tag('textarea', { cols: 20, rows: 40, name, ...attributes }, escapeText(value))
        : new Tag('input', { name, type: 'text', value, ...attributes });

    this.#fields.push(field);
  }

  render(): string {
    return this.#fields.map((field) => field.toString()).join('');
  }
}
