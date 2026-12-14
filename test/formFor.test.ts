import { readFileSync } from 'node:fs';
import { expect, test, vi } from 'vitest';
import HexletCode from '../src/index.js';

const template = { name: 'rob', job: 'hexlet', gender: 'm' };

test('renders an empty form with the default action and method', () => {
  expect(HexletCode.formFor(template, {}, vi.fn())).toBe('<form action="#" method="post"></form>');
});

test('uses the given URL as the form action', () => {
  expect(HexletCode.formFor(template, { url: '/users' }, vi.fn())).toBe(
    '<form action="/users" method="post"></form>',
  );
});

test('uses the given HTTP method', () => {
  expect(HexletCode.formFor(template, { method: 'get' }, vi.fn())).toBe(
    '<form action="#" method="get"></form>',
  );
});

test('calls the form configuration callback once', () => {
  const configure = vi.fn<() => void>();
  HexletCode.formFor(template, {}, configure);
  expect(configure).toHaveBeenCalledTimes(1);
});

test('renders text inputs and textareas in the order they were added', () => {
  const expected = readFileSync(
    new URL('./__fixtures__/form-with-fields.html', import.meta.url),
    'utf8',
  );
  const html = HexletCode.formFor(template, {}, (form) => {
    form.input('name');
    form.input('job', { as: 'textarea' });
    form.submit();
  });

  expect(html).toBe(expected.trimEnd());
});

test('adds custom attributes to a text input', () => {
  const html = HexletCode.formFor(template, {}, (form) => {
    form.input('name', { class: 'user-input' });
  });

  expect(html).toBe(
    '<form action="#" method="post"><label for="name">Name</label><input name="name" type="text" value="rob" class="user-input"></form>',
  );
});

test('overrides textarea defaults and treats the template value as text', () => {
  const html = HexletCode.formFor({ job: 'R&D <ops>' }, {}, (form) => {
    form.input('job', { as: 'textarea', rows: 50, cols: 50 });
  });

  expect(html).toBe(
    '<form action="#" method="post"><label for="job">Job</label><textarea cols="50" rows="50" name="job">R&amp;D &lt;ops&gt;</textarea></form>',
  );
});

test('customizes the label without changing the input attributes', () => {
  const html = HexletCode.formFor(template, {}, (form) => {
    form.input('job', { label: 'Profession & role', labelHtml: { class: 'label-lg' } });
  });

  expect(html).toBe(
    '<form action="#" method="post"><label for="job" class="label-lg">Profession &amp; role</label><input name="job" type="text" value="hexlet"></form>',
  );
});

test('points the label to the supplied input id', () => {
  const html = HexletCode.formFor(template, {}, (form) => {
    form.input('name', { id: 'user-name' });
  });

  expect(html).toBe(
    '<form action="#" method="post"><label for="user-name">Name</label><input name="name" type="text" value="rob" id="user-name"></form>',
  );
});

test('uses custom text for the submit button', () => {
  const html = HexletCode.formFor(template, {}, (form) => form.submit('Wow'));

  expect(html).toBe('<form action="#" method="post"><input type="submit" value="Wow"></form>');
});

test.each(['age', 'toString'])('rejects a field absent from the template: %s', (field) => {
  expect(() => HexletCode.formFor(template, {}, (form) => form.input(field))).toThrow(
    `Field '${field}' does not exist in the template.`,
  );
});
