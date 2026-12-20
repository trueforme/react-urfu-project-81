# Генератор форм

[![CI](https://github.com/trueforme/react-urfu-project-81/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/trueforme/react-urfu-project-81/actions/workflows/ci.yml)
[![hexlet-check](https://github.com/trueforme/react-urfu-project-81/actions/workflows/hexlet-check.yml/badge.svg)](https://github.com/trueforme/react-urfu-project-81/actions/workflows/hexlet-check.yml)

`@hexlet/code` — библиотека на TypeScript. Метод `formFor()` берёт значения полей из объекта и возвращает HTML-форму в виде строки.

Учебный проект [Хекслета](https://ru.hexlet.io/). [Как это должно работать](https://files.hexlet.app/a/100lcl).

## Проверка

В корне репозитория выполните те же команды, что и в CI (Node.js 22, npm и Make):

```bash
make install
make lint
npm run typecheck
make test-coverage
```

`make test-coverage` запускает тесты с порогом покрытия 80%. Отчёт — `coverage/index.html`. Для сборки пакета выполните `npm run build`.

Чтобы автопроверка Хекслета работала, не удаляйте и не переименовывайте `.github/workflows/hexlet-check.yml` и сам репозиторий.

## Использование

Пример в проекте, где `@hexlet/code` установлен как локальная зависимость:

```js
import HexletCode from '@hexlet/code';

const html = HexletCode.formFor({ name: 'rob', job: 'hexlet' }, { url: '/users' }, (form) => {
  form.input('name');
  form.input('job', { as: 'textarea', label: 'Profession' });
  form.submit();
});
```
