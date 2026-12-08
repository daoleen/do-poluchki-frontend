# 🤖 Agents Context (agents.md)

## 🛑 Важное правило
**Категорически запрещается** читать файлы, искать по содержимому или загружать в контекст любые файлы и каталоги из папки **`node_modules/`**.

## 📚 Документация и контекст проекта
- **[Архитектура и стек](docs/architecture.md)** — стек технологий, структура и команды запуска.
- **[Рабочий процесс и субагенты](docs/agents-workflow.md)** — описание субагентов (`coder-agent`, `tester-agent`, `docs-agent`).
- **[Руководство по тестированию](docs/testing.md)** — запуск unit- и E2E-тестов (`Vitest`, `Playwright`).
- **[Главная страница и верстка (DP-6)](docs/main-page.md)** — документация по структуре главной страницы, компоненту `MainComponent`, палитре цветов и дизайн-токенам (Figma), пайпам (`MonthPipe`, `SignedPercentPipe`, `TimeAgoPipe`).
- **[Страница маркетплейсов (DP-7)](docs/marketplaces-page.md)** — документация по структуре страницы маркетплейсов (`MarketplacesComponent`, `MarketplaceProductCardComponent`, `MarketplaceProductExpandedCardComponent`, `InfiniteScrollDirective`, `MarketService`).
- **[Корзина и сравнение цен (DP-8)](docs/product-cart-page.md)** — документация по структуре экрана «Корзина и сравнение цен» (`ProductCartComponent`, статические секции, распределение по магазинам, маршрут `route-map.svg`, сравнение цен на товары).
- **[Список покупок (DP-9)](docs/shopping-list-page.md)** — документация по структуре экрана «Список покупок» (`ShoppingListComponent`, signals + computed, вычеркивание позиций, прогресс и конфетти, поиск и чипсы категорий, модалка добавления, маршрут `/list`).
- **[Экран добавления товара (DP-10)](docs/add-grocery-product-page.md)** — документация по структуре экрана добавления продукта в корзину (`AddGroceryProductComponent`, `PriceChartComponent`, `GroceryProductService`, RxJS + Reactive Forms, саджесты поиска, история цен, альтернативы, маршрут `/cart/add`).
- **[Экран предзагрузки (DP-5)](docs/splash-screen.md)** — документация по SplashScreen (`SplashScreenComponent`, `SplashScreenService`, тайминги показа, ассеты, дисклеймер).
- **[Охотник за ценами (DP-12), загрузка фото (DP-13) и экран результата (DP-14)](docs/collector-page.md)** — документация по структуре экрана «Охотник за ценами» (`CollectorHunterComponent`), модальному экрану загрузки фото (`UploadPriceComponent`) и экрану результата распознавания (`OcrRecognitionResultComponent`).
- **[Настройки поиска (DP-11)](docs/product-cart-settings-page.md)** — документация по странице настроек оптимизации корзины (`ProductCartSettingsComponent`, модель `ProductCartSettings`, расширения, маршрут `/cart/settings`).

## ⚠️ Режим реализации задач
- **Без тестов**: На данный момент тесты не пишем и не проверяем при реализации новых задач.
