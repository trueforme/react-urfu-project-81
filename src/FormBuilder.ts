import { snapshotAttributes, type Attributes, type AttributeValue } from './attributes.js';

type FieldOptions = {
  as?: 'input' | 'textarea';
  label?: string;
  labelHtml?: Attributes;
};

type InputOptions<T extends object> = T &
  FieldOptions &
  Partial<Record<Exclude<keyof T, keyof FieldOptions>, AttributeValue>>;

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
  #controls: readonly Readonly<FormControl>[] = Object.freeze([]);

  constructor(private readonly template: object) {}

  input<T extends object>(name: string, options?: InputOptions<T>): void {
    const {
      as = 'input',
      label = name.charAt(0).toUpperCase() + name.slice(1),
      labelHtml = {},
      ...html
    }: FieldOptions = options ?? {};
    if (!Object.hasOwn(this.template, name)) {
      throw new Error(`Field '${name}' does not exist in the template.`);
    }

    const value = String((this.template as Record<string, unknown>)[name] ?? '');
    this.add({
      kind: 'field',
      as,
      name,
      value,
      attributes: snapshotAttributes(html),
      label,
      labelHtml: snapshotAttributes(labelHtml),
    });
  }

  submit(value = 'Save'): void {
    this.add({ kind: 'submit', value });
  }

  private add(control: FormControl): void {
    this.#controls = Object.freeze([...this.#controls, Object.freeze(control)]);
  }

  get controls(): readonly Readonly<FormControl>[] {
    return this.#controls;
  }
}
