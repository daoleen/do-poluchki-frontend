# Архитектура и функционал проекта (Architecture & Stack)

## 1. Функционал приложения
**DoPoluchki Frontend** — клиентская часть веб-приложения на Angular.
- **Аутентификация**: Keycloak (`keycloak-angular`, `keycloak-js`).
- **Ролевая модель**: `ROLE_USER`, `ROLE_ADMIN`, `UserGuard`.
- **Сервисы**: `UserService`, `HomeService`, `ErrorProcessorService`, `ServiceLocatorService`, `UserPrincipal`.
- **Маршруты**: `/` (главная), `/test-secured` (защищенный раздел).

## 2. Технологический стек
- **Фреймворк**: Angular 22+ (`@angular/core`, `@angular/router`, `@angular/forms`, `@angular/material`)
- **Язык**: TypeScript (`~6.0.2`)
- **Стили**: SCSS (`_variables.scss`, Angular Material)
- **Тестирование**: Vitest (`jsdom`), Playwright (`e2e`)
- **Менеджер пакетов**: npm

## 3. Запуск и разработка
- Установка зависимостей: `npm install`
- Запуск dev-сервера: `npm run start` (доступно на `http://localhost:4200/`)
- Watch-режим сборки: `npm run watch`
- Production сборка: `npm run build`
