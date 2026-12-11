import { expect, test } from 'vitest';
import Tag from '../src/Tag.js';

test('renders void tags without closing tags', () => {
  expect(new Tag('br').toString()).toBe('<br>');
  expect(new Tag('img', { src: 'path/to/image' }).toString()).toBe('<img src="path/to/image">');
  expect(new Tag('input', { type: 'submit', value: 'Save' }).toString()).toBe(
    '<input type="submit" value="Save">',
  );
});

test('renders paired tags with or without attributes and content', () => {
  expect(new Tag('div').toString()).toBe('<div></div>');
  expect(new Tag('label', {}, 'Email').toString()).toBe('<label>Email</label>');
  expect(new Tag('label', { for: 'email' }, 'Email').toString()).toBe(
    '<label for="email">Email</label>',
  );
});

test('preserves nested HTML and accepts numeric attributes', () => {
  const child = new Tag('textarea', { rows: 4 }, 'Email');
  expect(new Tag('div', {}, child.toString()).toString()).toBe(
    '<div><textarea rows="4">Email</textarea></div>',
  );
});

test('escapes special characters in attribute values', () => {
  const tag = new Tag('input', { value: 'A & "B" <C>' });
  expect(tag.toString()).toBe('<input value="A &amp; &quot;B&quot; &lt;C&gt;">');
});

test('recognizes void tag names regardless of case', () => {
  expect(new Tag('BR').toString()).toBe('<BR>');
});
