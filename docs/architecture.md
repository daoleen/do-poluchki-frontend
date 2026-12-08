# Архитектура и функционал проекта (Architecture & Stack)

## 1. Функционал приложения
**DoPoluchki Frontend** — клиентская часть веб-приложения на Angular.
- **Аутентификация**: Keycloak (`keycloak-angular`, `keycloak-js`).
- **Ролевая модель**: `ROLE_USER`, `ROLE_ADMIN`, `UserGuard` (роут `/main` требует входа — при отсутствии роли выполняется `userService.login()`).
- **Сервисы**: `UserService`, `HomeService`, `ErrorProcessorService`, `ServiceLocatorService`, `MarketService`, `SavingsService`, `ShoppingCartService`, `GroceryProductService`, `UserPrincipal`, `SplashScreenService` (экран предзагрузки).
- **Маршруты**: `/` (главная / `HomeComponent`), `/main` (`MainComponent`, защищён `UserGuard`), `/marketplaces` (`MarketplacesComponent`, защищён `UserGuard`), `/cart` (`ProductCartComponent`, без `UserGuard`), `/cart/add` (`AddGroceryProductComponent`, без `UserGuard`, TODO canActivate), `/list` (`ShoppingListComponent`, без `UserGuard`), `/collector/hunter` (`CollectorHunterComponent`, без `UserGuard`).
- **Компоненты интерфейса**:
  - `App` (`app.html`, `app.scss`) — корневой компонент со скелетом приложения: экран предзагрузки `<app-splash-screen>` (см. [docs/splash-screen.md](splash-screen.md)), `<div class="content">` с `router-outlet` и нижняя навигация `.bottom-nav` (Главная `/main`, Маркеты `/marketplaces`, Корзина `/cart`, Профиль `/profile`); футер и mat-drawer-скелет удалены.
  - `SplashScreenComponent` (`component/splash/`) — экран предзагрузки по макету `splash.html`: градиентный фон, плавающие ценники, логотип, ротация фраз с иконками, прогресс-бар, правовой дисклеймер. Скрывается не ранее чем через 5 секунд после старта и только после готовности приложения (`SplashScreenService.markAppReady()`), с fade-out 0.6s. Подробнее см. [docs/splash-screen.md](splash-screen.md).
  - `MainComponent` (`main.component.ts/.html/.scss`) — компонент главного экрана и верстки на основе дизайн-макетов (OnPush), использует `MonthPipe`, `SignedPercentPipe`, `TimeAgoPipe` и сервисы `UserService`, `SavingsService`, `ShoppingCartService`, `MarketService`.
  - `MarketplacesComponent` (`marketplaces.component.ts/.html/.scss`) — компонент экрана «Маркеты» и верстки по дизайн-макетам (OnPush), включает демо-свитчер на 6 состояний (`none/ozon/wb/vek/ozon-wb/all`, сигналы + computed), мок-данные (10 товаров, 3 маркетплейса), статические SVG-иконки в `public/assets/`. Подробнее см. [docs/marketplaces-page.md](marketplaces-page.md).
  - `ProductCartComponent` (`product-cart.component.ts/.html/.scss`) — компонент экрана «Корзина и сравнение цен» и верстки по дизайн-макетам (`OnPush`, `standalone: false`, статические данные в шаблоне, распределение по магазинам, интерактивная карта маршрута `route-map.svg`, сравнение цен на товары). Подробнее см. [docs/product-cart-page.md](product-cart-page.md).
  - `ShoppingListComponent` (`component/shopping-list/shopping-list.component.ts/.html/.scss`) — интерактивный экран «Список покупок» (`OnPush`, `standalone: false`, объявлен в `AppModule`): Angular signals + computed (список, фильтры, прогресс), мок-данные 15 позиций, вычеркивание с тостами, конфетти при 100% сборе, модалка добавления позиции, чипсы категорий и живой поиск. Подробнее см. [docs/shopping-list-page.md](shopping-list-page.md).
  - `AddGroceryProductComponent` (`component/add-grocery-product/`) и `PriceChartComponent` (`component/add-grocery-product/price-chart/`) — экран добавления продукта в корзину и сравнения цен по магазинам (`OnPush`, `standalone: false`, RxJS + Reactive Forms, поиск с саджестами, история цен, альтернативы, роут `/cart/add`). Подробнее см. [docs/add-grocery-product-page.md](add-grocery-product-page.md).
  - `CollectorHunterComponent` (`collector-hunter.component.ts/.html/.scss`) — компонент экрана «Охотник за ценами» и верстки по дизайн-макетам (`OnPush`, `standalone: false`, мок-данные в шаблоне). Подробнее см. [docs/collector-page.md](collector-page.md).
  - `UploadPriceComponent` (`component/collector/upload-price/`) — модальное окно (MatBottomSheet) загрузки фото ценника с 4 шагами: выбор файла (drag & drop, камера/галерея), обработка OCR, редактирование результата, экран успеха. Подробнее см. [docs/collector-page.md](collector-page.md).
  - `OcrRecognitionResultComponent` (`component/collector/upload-price/ocr-recognition-result/`) — экран результата распознавания цен по макету Save-photo-price.html (DP-14). Подробнее см. [docs/collector-page.md](collector-page.md).
  - `HomeComponent`.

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