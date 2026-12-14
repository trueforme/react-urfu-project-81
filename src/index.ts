import FormBuilder from './FormBuilder.js';
import Tag from './Tag.js';

type FormOptions = {
  url?: string;
  method?: string;
};

export default class HexletCode {
  static formFor(
    template: object,
    { url = '#', method = 'post' }: FormOptions = {},
    configure?: (form: Pick<FormBuilder, 'input'>) => void,
  ): string {
    const form = new FormBuilder(template);
    configure?.(form);
    return new Tag('form', { action: url, method }, form.render()).toString();
  }
}
