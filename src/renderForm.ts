import type { FormControl } from './FormBuilder.js';
import Tag from './Tag.js';

function escapeText(value: string): string {
  return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
}

function textareaContent(value: string): string {
  const text = escapeText(value.replace(/^\r\n?/, '\n'));
  return text.startsWith('\n') ? `\n${text}` : text;
}

function renderControl(control: FormControl): string {
  if (control.kind === 'submit') {
    return new Tag('input', { type: 'submit', value: control.value }).toString();
  }

  const { as, name, value, attributes, label, labelHtml } = control;
  const caption = new Tag('label', { for: attributes.id ?? name, ...labelHtml }, escapeText(label));
  const field =
    as === 'textarea'
      ? new Tag('textarea', { cols: 20, rows: 40, name, ...attributes }, textareaContent(value))
      : new Tag('input', { name, type: 'text', value, ...attributes });

  return caption.toString() + field.toString();
}

export default function renderForm(
  action: string,
  method: string,
  controls: readonly FormControl[],
): string {
  return new Tag('form', { method, action }, controls.map(renderControl).join('')).toString();
}
