import assert from 'node:assert/strict';
import { test } from 'node:test';
import Tag from '../dist/Tag.js';

test('renders void tags without closing tags', () => {
  assert.equal(new Tag('br').toString(), '<br>');
  assert.equal(new Tag('img', { src: 'path/to/image' }).toString(), '<img src="path/to/image">');
  assert.equal(
    new Tag('input', { type: 'submit', value: 'Save' }).toString(),
    '<input type="submit" value="Save">',
  );
});

test('renders paired tags with or without attributes and content', () => {
  assert.equal(new Tag('div').toString(), '<div></div>');
  assert.equal(new Tag('label', {}, 'Email').toString(), '<label>Email</label>');
  assert.equal(
    new Tag('label', { for: 'email' }, 'Email').toString(),
    '<label for="email">Email</label>',
  );
});

test('preserves nested HTML and accepts numeric attributes', () => {
  const child = new Tag('textarea', { rows: 4 }, 'Email');
  assert.equal(new Tag('div', {}, child.toString()).toString(), '<div><textarea rows="4">Email</textarea></div>');
});

test('escapes special characters in attribute values', () => {
  const tag = new Tag('input', { value: 'A & "B" <C>' });
  assert.equal(tag.toString(), '<input value="A &amp; &quot;B&quot; &lt;C&gt;">');
});
