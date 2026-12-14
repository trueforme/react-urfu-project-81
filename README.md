# Генератор форм на Typescript

[![CI](https://github.com/trueforme/react-urfu-project-81/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/trueforme/react-urfu-project-81/actions/workflows/ci.yml)
[![hexlet-check](https://github.com/trueforme/react-urfu-project-81/actions/workflows/hexlet-check.yml/badge.svg)](https://github.com/trueforme/react-urfu-project-81/actions)

Библиотека, с помощью которой удобно создавать формы в шаблонах сайтов. Она заметно сокращает код описания формы за счет автоматической обработки ошибок и различных контролов.

Учебный проект Хекслета: https://ru.hexlet.io/
Как это должно работать: https://files.hexlet.app/a/100lcl

## Стек

- TypeScript

## Установка

```bash
git clone https://github.com/trueforme/react-urfu-project-81.git
cd react-urfu-project-81
make install
```

## Проверки

```bash
make lint
make test
make test-coverage
```

Минимальное покрытие — 80%. HTML-отчёт сохраняется в `coverage/index.html`.

## Использование

Соберите пакет командой `npm run build`. Пример импорта из пакета:

```js
import HexletCode from '@hexlet/code';

const template = { name: 'rob', job: 'hexlet' };
const html = HexletCode.formFor(template, { url: '/users' }, (form) => {
  form.input('name', { id: 'name', class: 'user-input' });
  form.input('job', { id: 'job', as: 'textarea', rows: 5, label: 'Profession' });
  form.submit();
});

console.log(html);
```

```html
<form action="/users" method="post">
  <label for="name">Name</label>
  <input name="name" type="text" value="rob" id="name" class="user-input">
  <label for="job">Profession</label>
  <textarea cols="20" rows="5" name="job" id="job">hexlet</textarea>
  <input type="submit" value="Save">
</form>
```

---

<details>
<summary>Автоматические тесты Хекслета</summary>

Тесты запускаются на каждый коммит. За запуск отвечает файл `.github/workflows/hexlet-check.yml` — не удаляйте и не переименовывайте ни его, ни репозиторий.

</details>

## О Хекслете

[Хекслет](https://ru.hexlet.io/) — школа программирования: авторские программы обучения с практикой, поддержкой наставников и реальными проектами, которые остаются в резюме. Этот репозиторий — один из таких проектов.
