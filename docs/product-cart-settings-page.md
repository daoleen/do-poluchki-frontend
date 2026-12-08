# ⚙️ Страница настроек оптимизации корзины (DP-11)

Документация описывает реализацию компонента экрана настроек оптимизации корзины (`ProductCartSettingsComponent` в `src/app/component/product-cart-settings/`), добавленного в рамках тикета DP-11 на основе макета `DoPoluchki_resources/ProductCart-settings.html`.

---

## 🏗 Архитектура и структура компонентов

1. **Компонент (`src/app/component/product-cart-settings/`)**:
   - **`ProductCartSettingsComponent`**: Работает в режиме `ChangeDetectionStrategy.OnPush`, `standalone: false`, реализует интерфейс `OnInit`. Не использует сигналы (`signals`) — построен на обычных свойствах класса и вызовах `ChangeDetectorRef.markForCheck()`.
   - **Зависимости и сервисы**: 
     - `ShopService` (`getAvailableShops()`)
     - `GroceryProductService` (`getProductCartSettings()`, `updateProductCartSettings()`)
     - `ErrorProcessorService` (централизованная обработка ошибок)
     - `ChangeDetectorRef` (управление детектированием изменений при OnPush)
   - **Модуль**: Задекларирован в корневом `AppModule` (`src/app/app-module.ts`).

2. **Состояния UI и флаги**:
   - **Загрузка (`loadingShops` / `loadingSettings`)**: Отображение скелетонов интерфейса во время получения данных из сервисов.
   - **Ошибка загрузки (`loadError`)**: Отображение карточки ошибки с кнопкой «Повторить» (`loadData()`) и вызовом `ErrorProcessorService.processError(error)`.
   - **Сохранение (`saving`, `saveFinished`)**: Кнопка сохранения переходит в состояние «Сохранение...» (disabled). Обработка завершения потока обновления настроек.
   - **Успех (`saved`)**: Зеленая кнопка «✓ Сохранено!» (на 2с) + всплывающий тост «Настройки сохранены!» + возврат назад (`history.back()`) через 1.5с. Защита от двойного вызова (`saveFinished`).
   - **Сброс к дефолтам**: Подтверждение через `confirm()` с восстановлением дефолтных значений и показом тоста.

---

## 📱 Секции интерфейса и шаблона (`product-cart-settings.component.html`)

1. **Шапка экрана**:
   - Кнопка возврата назад (вызывает `goBack()` / `history.back()`), заголовок «Настройки поиска» и кнопка сброса настроек («Сбросить»).
2. **Секция «Район поиска»**:
   - Тумблер включения/выключения геопозиции (`useLocation`).
   - Интерактивная карта-плейсхолдер (`.map-placeholder`) с меткой центра Минска и кнопкой определения геолокации (`detectLocation()`) через `navigator.geolocation.getCurrentPosition()`.
3. **Секция «Оптимизация маршрута»**:
   - Тумблер ограничения магазинов (`useShopsLimit`).
   - Контроллер лимита магазинов (`1..10`) с кнопками `-` / `+`, отображением выбранного значения (например, «3 магазина») и эффектом пульсации (`limitPulse`).
4. **Секция «Бюджет времени»**:
   - Тумблер ограничения времени (`useTimeBudget`).
   - Слайдер (`range`) диапазона 10–90 минут с шагом 5 минут (`min: 10, max: 90, step: 5`).
5. **Секция «Способ передвижения»**:
   - Тумблер выбора транспорта (`useTransportationMode`).
   - Карточки/кнопки выбора (`WALK`, `BIKE`, `CAR`, `BUS`) с иконками и подсветкой активного режима.
6. **Секция «Минимальная выгода»**:
   - Тумблер порога выгоды (`useSavingsThreshold`).
   - Текстовый инпут суммы в BYN (валидация диапазона `0..50`, обработка ошибок ввода `savingsError`).
7. **Секция «Предпочитаемые сети»**:
   - Тумблер исключения сетей (`usePreferences`).
   - Список доступных магазинов с индивидуальными иконками, цветами плашек (`SHOP_ICON_COLORS`) и тумблерами включения/исключения сетей (`excludedShopIds` в виде `Set<number>`).

---

## 📦 Модели данных и расширения

1. **`ProductCartSettings`** (`src/app/domain/product.cart.settings.ts`):
   - Доменный класс модели настроек: `location`, `maxShopsCount`, `maxShoppingTimeMinutes`, `transportationMode`, `minDiscountAmountForAdditionalShop`, `excludedShopIds`.
   - Статический метод `fromJson(json)`. Семантика модели: `null` поле = тумблер выключен, non-null = включен.
2. **`ProductCartSettingsExtensions`** (`src/app/domain/product.cart.settings.extensions.ts`):
   - **`TransportationModeOption`**: Класс опции передвижения (режим, текст, путь к SVG-иконке).
   - **`ProductCartSettingsDefaults`**: Класс констант и дефолтных значений (`DEFAULT_LOCATION`, `DEFAULT_MAX_SHOPS_COUNT = 3`, `DEFAULT_MAX_SHOPPING_TIME_MINUTES = 30`, `DEFAULT_TRANSPORTATION_MODE = BIKE`, `DEFAULT_MIN_DISCOUNT_AMOUNT = 1.50`, `DEFAULT_EXCLUDED_SHOP_IDS = [4]`, границы значений и палитра цветов магазинов `SHOP_ICON_COLORS`).

---

## 🎨 Дизайн-ассеты и иконки

- **Иконки (`public/assets/icons/cart-settings/`)**: 7 SVG-файлов с `xmlns`:
  - `back-arrow.svg`
  - `geo.svg`
  - `save.svg`
  - `transport-walk.svg`, `transport-bike.svg`, `transport-car.svg`, `transport-bus.svg`
- Подключаются через теги `<img>` в шаблоне.

---

## 🚏 Маршрутизация

- Добавлен роут `/cart/settings` в `src/app/app-routing-module.ts`, связывающий путь с `ProductCartSettingsComponent`.
- Маршрут доступен без авторизации (`// TODO: canActivate`).

---

## 🧪 Скоуп и особенности реализации

- **Скоуп**: Полная реализация экрана настроек оптимизации корзины по ТЗ DP-11 и дизайн-макету `DoPoluchki_resources/ProductCart-settings.html`.
- **Особенность RxJS / Observables**: Метод `updateProductCartSettings()` в мок-сервисе возвращает пустой observable — компонент корректно обрабатывает и `next`, и `complete` для сброса флага сохранения и запуска таймера успеха.
