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
- **[Охотник за ценами (DP-12)](docs/collector-page.md)** — документация по структуре экрана «Охотник за ценами» (`CollectorHunterComponent`, статические секции, мок-данные, методы загрузки цены) и экрану загрузки фото ценника (DP-13, `UploadPriceComponent` + шаги, MatBottomSheet).

## ⚠️ Режим реализации задач
- **Без тестов**: На данный момент тесты не пишем и не проверяем при реализации новых задач.
