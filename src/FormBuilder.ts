type AttributeValue = string | number;
type Attributes = Readonly<Record<string, AttributeValue>>;

type InputOptions = {
  as?: 'input' | 'textarea';
  label?: string;
  labelHtml?: Attributes;
  [key: string]: AttributeValue | Attributes | undefined;
};

export type FormControl =
  | {
      kind: 'field';
      as: 'input' | 'textarea';
      name: string;
      value: string;
      attributes: Attributes;
      label: string;
      labelHtml: Attributes;
    }
  | { kind: 'submit'; value: string };

export default class FormBuilder {
  #controls: FormControl[] = [];

  constructor(private readonly template: object) {}

  input(
    name: string,
    {
      as = 'input',
      label = name.charAt(0).toUpperCase() + name.slice(1),
      labelHtml = {},
      ...options
    }: InputOptions = {},
  ): void {
    if (!Object.hasOwn(this.template, name)) {
      throw new Error(`Field '${name}' does not exist in the template.`);
    }

    const value = String((this.template as Record<string, unknown>)[name] ?? '');
    const attributes = Object.fromEntries(
      Object.entries(options).filter((entry): entry is [string, AttributeValue] => {
        const [, attributeValue] = entry;
        return typeof attributeValue === 'string' || typeof attributeValue === 'number';
      }),
    );
    this.#controls.push({ kind: 'field', as, name, value, attributes, label, labelHtml });
  }

  submit(value = 'Save'): void {
    this.#controls.push({ kind: 'submit', value });
  }

  get controls(): readonly FormControl[] {
    return this.#controls;
  }
}
