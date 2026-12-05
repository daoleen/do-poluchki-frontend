# 🎯 Экран «Охотник за ценами» (DP-12)

Документация описывает реализацию компонента экрана «Охотник за ценами» (`CollectorHunterComponent` в `src/app/component/collector/collector-hunter/`), добавленного в рамках тикета DP-12.

---

## 🏗 Архитектура и структура компонента

1. **Компонент (`src/app/component/collector/collector-hunter/`)**:
   - **`CollectorHunterComponent`**: Работает в режиме `ChangeDetectionStrategy.OnPush`, `standalone: false`, реализует `OnInit`.
   - **Маршрут**: Добавлен лениво загружаемый роут `/collector` через `CollectorModule` в `src/app/app-routing-module.ts`, защищенный `UserGuard`.
   - **Модели и домены**: Добавлены классы `PriceCollectMethod`, `PriceCollectorReward`, `RewardLevel`, `UserRewardLevel`, а также энум `PriceCollectMethodType`.
   - **Сервисы**: Добавлен `RewardService` для получения уровня пользователя, списка методов и постраничной истории подвигов (`getRecentRewards`).
   - **Пагинация и скролл**: Интегрирован `InfiniteScrollDirective` и `MatProgressSpinner` с постраничной подгрузкой истории подвигов через слайсы (`Slice<PriceCollectorReward>`).
   - **Пайпы**: Используется `TimeAgoPipe` для форматирования даты в истории.
   - **Модуль**: Объявлен в `CollectorModule` (`src/app/component/collector/collector-module.ts`), импортирует `AppModule` для доступа к общим пайпам и директивам.

2. **Структура и секции шаблона (`collector-hunter.component.html`)**:
   - **Шапка экрана**: Заголовок и логотип.
   - **Карточка уровня**: Динамически отображает уровень пользователя (`userLevel.level.name`), медаль, прогресс-бар и очки до следующего уровня.
   - **Карточка «Совет дня»**: Совет для коллекционеров цен.
   - **Секция «Как загрузить цену?»**: Динамический список способов загрузки (`collectMethods`) с наградами.
   - **Секция «Твои подвиги сегодня»**: Динамический список истории с постраничной подгрузкой (`InfiniteScrollDirective`).

---

## 🎨 Дизайн-токены и палитра (Figma)

Используются переменные из `src/styles/_variables.scss`:
- **Шрифт**: `Manrope`, без засечек.
- **Основные токены**:
  - `$bg-warm`: `#FFF9F2` (фоновый цвет)
  - `$main-dark`: `#32271F` (основной цвет текста)
  - `$text-muted`: `#8A7B70` (второстепенный текст)
  - `$banner-orange`: `#FFB473` (акцентные кнопки и плашки)
  - БЭМ-классы: `.collector-hunter__...`

---

## 📁 Статические ресурсы (`public/assets/images/collector/`)

Все графические элементы подключены как отдельные файлы:
- `coin.svg` — монета для наград
- `history-bread.svg`, `history-check.svg`, `history-milk.svg` — иконки истории
- `level-medal.svg` — медаль уровня
- `logo.svg` — логотип экрана
- `method-photo.svg`, `method-qr.svg`, `method-scan.svg` — иконки методов загрузки цены
- `tip-icon.svg` — иконка совета дня

---

## 🚏 Маршрутизация

- Добавлен роут `/collector` (`loadChildren: () => CollectorModule`) в `src/app/app-routing-module.ts`.
- Роут защищен `UserGuard`.
- `CollectorHunterComponent` объявлен в `CollectorModule` (`src/app/component/collector/collector-module.ts`).

---

## 🧪 Скооп и тестирование

- **Скоуп**: Реализация бизнес-логики, доменных моделей, сервиса `RewardService`, динамической подгрузки методов, уровня пользователя и истории подвигов с бесконечным скроллом для экрана «Охотник за ценами».
- **Тестирование**: Unit-тест для `CollectorHunterComponent` (`collector-hunter.component.spec.ts`) и `RewardService` (`reward.service.spec.ts`). Тест компонента замокан с учётом `provideHttpClient`, `Keycloak` и необходимых пайпов/директив.

---

# 📸 Экран загрузки фото ценника (DP-13)

Модальное окно загрузки фотографии ценника (`UploadPriceComponent` в `src/app/component/collector/upload-price/`), добавленное в рамках тикета DP-13.

## 🏗 Архитектура

1. **Компонент-контейнер** (`UploadPriceComponent`):
   - Открывается как **Angular Material `MatBottomSheet`** из метода `CollectorHunterComponent.uploadPrice(method: PriceCollectMethod)` (`MatBottomSheet.open(UploadPriceComponent, { data: { method }, panelClass: 'upload-price-sheet' })`).
   - Данные передаются через `MAT_BOTTOM_SHEET_DATA` (`UploadPriceSheetData` — метод загрузки цены с наградой `reward`).
   - Управляет текущим шагом: `upload → processing → result → success`; при закрытии (крестик, кнопка завершения, dismiss оверлея) состояние сбрасывается, `ObjectURL` превью освобождается в `ngOnDestroy`.
   - `standalone: false`, `OnPush`, объявлен в `CollectorModule`.
2. **Подкомпоненты-шаги** (все `standalone: false`, `OnPush`, лежат рядом с контейнером):
   - `UploadPriceUploadStepComponent` — drag & drop зона, скрытые `<input type="file" accept="image/*">` (галерея) и с `capture="environment"` (камера), валидация `image/*`, output `fileSelected`.
   - `UploadPriceProcessingStepComponent` — превью фото (`URL.createObjectURL`), CSS-спиннер, пошаговый чек-лист OCR (1. Загружаем фото, 2. Ищем ценник в кадре, 3. Распознаём текст и цифры, 4. Сверяем со штрихкодом) со статусами `active/done` (600 мс на шаг, интервал очищается в `ngOnDestroy`), output `completed`.
   - `UploadPriceResultStepComponent` — редактируемые поля распознанных данных (название, цена, штрихкод) с бейджами уверенности OCR (96% / 100%, мок), селектор магазинов (Евроопт, Гиппо, Копеечка, Санта, Соседи), кнопка «Отправить цену» с бейджем «+N ₽» (reward из метода), output `submitted`.
   - `UploadPriceSuccessStepComponent` — иконка успеха с pop-анимацией, карточка награды (+N очков, прогресс до уровня «Легенда», мок), output `finished` → закрытие bottom sheet.
3. **Стили BottomSheet**: кастомизация панели через глобальный класс `upload-price-sheet` в `src/styles.scss` (mobile: снизу, скругление `28px 28px 0 0`, max-width 420px; desktop min-width 500px: центрированное окно). Внутренние стили используют токены `src/styles/_variables.scss` (`$accent`, `$accent-strong`, `$bg-warm`, `$main-dark`, `$text-muted`, `$card-border`, `$banner-chip`, `$banner-orange`, `$green-track`, `$green-dark`, `$brown-dark`, `$olive-bg`).

## 📁 Статические ресурсы (дополнение)

Добавлены в `public/assets/images/collector/`:
- `upload-arrow.svg`, `camera.svg`, `gallery.svg`, `close.svg`, `check.svg`, `location-pin.svg`, `reward-clock.svg`, `success-check.svg` — все с обязательным `xmlns="http://www.w3.org/2000/svg"`.
