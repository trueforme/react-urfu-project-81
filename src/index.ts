import FormBuilder from './FormBuilder.js';
import renderForm from './renderForm.js';

type FormOptions = {
  url?: string;
  method?: string;
};

export default class HexletCode {
  static formFor(
    template: object,
    { url = '#', method = 'post' }: FormOptions = {},
    configure?: (form: Pick<FormBuilder, 'input' | 'submit'>) => void,
  ): string {
    const form = new FormBuilder(template);
    configure?.(form);
    return renderForm(url, method, form.controls);
  }
}
