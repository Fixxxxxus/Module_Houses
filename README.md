# Module Houses — лендинг

Модульные дома под ключ. Лендинг на React + Tailwind + Vite.

**Фото на сайте:** по умолчанию стоят SVG-заглушки из `public/` (они всегда открываются, в т.ч. на GitHub Pages). Чтобы поставить свои фото — положите в `public/` файлы `hero.jpg`, `features.jpg`, `how.jpg`, `testimonials.jpg`, `cta.jpg` и в `src/App.jsx` в объекте `IMAGES` замените расширения `.svg` на `.jpg`.

## Локальный запуск

```bash
npm install
npm run dev
```

Откройте **http://localhost:5173/Module_Houses/** (обязательно с путём `/Module_Houses/` — иначе картинки не подгрузятся).

Проверка production-сборки как на GitHub Pages: `npm run build && npm run preview`, затем открыть http://localhost:4173/Module_Houses/

## Как выложить сайт на GitHub Pages

### Шаг 1. Репозиторий на GitHub

1. Зайди на [github.com](https://github.com) и нажми **New repository** (или **+** → **New repository**).
2. **Repository name** укажи **Module_Houses** (или другое имя — тогда его нужно будет подставить в шаг 4).
3. Репозиторий создавай **пустым** (без README, .gitignore).
4. Нажми **Create repository**.

### Шаг 2. Подключить проект к репозиторию и отправить код

В терминале в папке проекта выполни (подставь свой логин вместо `ТВОЙ_ЛОГИН`):

```bash
git init
git add .
git commit -m "Module Houses landing"
git branch -M main
git remote add origin https://github.com/ТВОЙ_ЛОГИН/Module_Houses.git
git push -u origin main
```

Если репозиторий назван не **Module_Houses**, в `vite.config.js` замени `base: '/Module_Houses/'` на `base: '/ИмяТвоегоРепо/'`.

### Шаг 3. Собрать проект и выложить на GitHub Pages

```bash
npm run deploy
```

Эта команда делает `npm run build` и пушит папку `dist` в ветку **gh-pages**.

### Шаг 4. Включить GitHub Pages в настройках репозитория

1. На GitHub открой свой репозиторий **Module_Houses**.
2. Зайди в **Settings** → в левом меню выбери **Pages**.
3. В блоке **Build and deployment**:
   - **Source:** **Deploy from a branch**
   - **Branch:** выбери **gh-pages**, папка **/(root)**
4. Нажми **Save**.

Через 1–2 минуты сайт откроется по адресу:

**https://ТВОЙ_ЛОГИН.github.io/Module_Houses/**

(если репозиторий называешь по-другому — подставь его имя вместо `Module_Houses` в URL).

### Обновление сайта после изменений

После любых правок в коде:

```bash
git add .
git commit -m "Описание изменений"
git push
npm run deploy
```

Сайт на GitHub Pages обновится автоматически (иногда с задержкой до пары минут).
