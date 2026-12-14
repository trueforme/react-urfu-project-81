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
