# ТЗ: DP-6 — Верстка основного скелета приложения и главной страницы, обновление темы и стилей

## 1. Контекст и цель (Context & Goal)
- **Проблема**: Приложение имеет базовый заглушечный скелет (`app.html`), стандартный компонент `main` и базовую цветовую схему темы, не соответствующие реальным дизайн-макетам.
- **Цель**: 
  1. Реализовать верстку основного скелета приложения в `src/app/app.html` на основе макетов.
  2. Реализовать верстку экрана "Главная" в компоненте `main` (`src/app/component/main/main.component.html`, `.ts`, `.scss`) на основе файла макета `@../DoPoluchki_resources/Main.html` (игнорируя блоки `data-layer="Статус-бар"`).
  3. Настроить и обновить цветовую схему шаблона в `@src/themes.scss` и скорректировать общие стили в `@src/styles.scss`, `@src/app/app.scss` и стили `main` компонента на основе анализа файлов макетов (`Collector.html`, `Marketpalces.html`, `Marketpalces_partly_auth.html`, `ProductCart.html`, `Save-photo-price.html`, `Upload-photo-price.html`).

## 2. Функциональные требования (Functional Requirements)
- **Общий скелет приложения (`app.html`, `app.scss`)**:
  - Контейнер приложения (Material drawer container / Flex layout), боковое меню (sidenav), область основного контента (`router-outlet`), шапка и подвал (при необходимости согласно макетам).
  - Адаптивность под мобильные и десктопные экраны.
- **Главная страница (`main.component`)**:
  - Верстка главной страницы из `Main.html`: приветствие пользователя ("Привет, Анна!"), баннеры/карточки акций/выгоды, блок уведомлений, список категорий/сервисов/маркетплейсов, навигационные элементы.
  - Игнорирование любых блоков с `data-layer="Статус-бар"`.
- **Цветовая схема и стили (`themes.scss`, `styles.scss`, `app.scss`, `main.component.scss`)**:
  - Определение палитры цветов в `themes.scss` и `_variables.scss` согласно дизайн-макетам (`#32271F`, `#8A7B70`, `#FF7A3D`, `#E85A1F`, `#63371D`, и др.).
  - Корректировка шрифтов (Manrope, Inter, Andika, Source Sans Pro), отступов и общих стилей.

## 3. Технические детали реализации (Technical Details)
- **Компоненты**:
  - `src/app/app.html` и `src/app/app.scss`
  - `src/app/component/main/main.component.html`, `main.component.scss`, `main.component.ts`
- **Стили**:
  - `src/themes.scss`, `src/styles.scss`, `src/styles/_variables.scss`
- **Паттерны Angular**:
  - Использование Angular Material, Standalone/Module компоненты (проект использует NgModule `AppModule`), корректная привязка стилей SCSS.

## 4. Граничные случаи и обработка ошибок (Edge Cases & Error Handling)
- Коррентное отображение сетки и адаптивность при изменении ширины экрана (mobile, tablet, desktop).
- Отсутствие переполнения текста (word-break, text-overflow).

## 5. Сценарии тестирования (Test Scenarios)
- **Unit тесты**:
  - Проверка рендеринга `MainComponent` и `AppComponent`.
- **E2E / Playwright тесты**:
  - Проверка загрузки главной страницы, отображения основных элементов скелета и контента главной страницы.
- **Ручные тест-кейсы**:
  - Визуальная сверка с макетами `Main.html`, проверка работы адаптивности.
