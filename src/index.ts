import Tag from './Tag.js';

type FormOptions = {
  url?: string;
  method?: string;
};

export default class HexletCode {
  static formFor(
    _template: object,
    { url = '#', method = 'post' }: FormOptions = {},
    configure?: (form: object) => void,
  ): string {
    configure?.({});
    return new Tag('form', { action: url, method }).toString();
  }
}
