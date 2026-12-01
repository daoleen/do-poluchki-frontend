# Архитектура и функционал проекта (Architecture & Stack)

## 1. Функционал приложения
**DoPoluchki Frontend** — клиентская часть веб-приложения на Angular.
- **Аутентификация**: Keycloak (`keycloak-angular`, `keycloak-js`).
- **Ролевая модель**: `ROLE_USER`, `ROLE_ADMIN`, `UserGuard`.
- **Сервисы**: `UserService`, `HomeService`, `ErrorProcessorService`, `ServiceLocatorService`, `UserPrincipal`.
- **Маршруты**: `/` (главная / `HomeComponent`), `/main` (`MainComponent`), `/test-secured` (защищенный раздел / `SecuredHomeTestComponent`).
- **Компоненты интерфейса**: 
  - `App` (`app.html`, `app.scss`) — корневой компонент со скелетом приложения (Angular Material `mat-drawer-container`, боковая панель `mat-drawer`, область контента и подвал).
  - `MainComponent` (`main.component.ts/.html/.scss`) — компонент главного экрана и верстки на основе дизайн-макетов.
  - `HomeComponent`, `SecuredHomeTestComponent`.

## 2. Технологический стек
- **Фреймворк**: Angular 22+ (`@angular/core`, `@angular/router`, `@angular/forms`, `@angular/material`)
- **Язык**: TypeScript (`~6.0.2`)
- **Стили и дизайн**: SCSS, Angular Material, переменные (`_variables.scss`, `themes.scss`) и палитра цветов на основе дизайн-макетов.
- **Тестирование**: Vitest (`jsdom`), Playwright (`e2e`)
- **Менеджер пакетов**: npm

## 3. Запуск и разработка
- Установка зависимостей: `npm install`
- Запуск dev-сервера: `npm run start` (доступно на `http://localhost:4200/`)
- Watch-режим сборки: `npm run watch`
- Production сборка: `npm run build`
