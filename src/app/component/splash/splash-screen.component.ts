import { AfterViewInit, ChangeDetectionStrategy, Component, DestroyRef, inject, signal } from '@angular/core';
import {
    SplashScreenService,
    pageOpenTimestamp,
} from '../../service/splash.screen.service';

interface SplashPhrase {
    icon: string;
    text: string;
}

const PHRASE_ROTATION_MS = 2200;
const PHRASE_FADE_MS = 250;
const PROGRESS_TICK_MS = 50;
const PROGRESS_TARGET_PERCENT = 85;
const PROGRESS_DURATION_MS = 2500;
/** Длительность затухания статического сплэша из index.html при передаче компоненту. */
const STATIC_SPLASH_FADE_MS = 300;

const PHRASES: SplashPhrase[] = [
    { icon: 'icon-cart.svg', text: 'Считаем ваши сэкономленные рубли...' },
    { icon: 'icon-milk.svg', text: 'Ищем, где дешевле молоко...' },
    { icon: 'icon-map.svg', text: 'Оптимизируем маршрут до магазина...' },
    { icon: 'icon-search.svg', text: 'Проверяем цены на Ozon и WB...' },
    { icon: 'icon-money.svg', text: 'Кошелёк уже говорит спасибо!' },
    { icon: 'icon-target.svg', text: 'Готовим вашу выгоду...' },
    { icon: 'icon-chart.svg', text: 'Ловим скидки по всем фронтам...' },
    { icon: 'icon-run.svg', text: 'Прокладываем путь к экономии...' },
];

@Component({
    selector: 'app-splash-screen',
    standalone: false,
    templateUrl: './splash-screen.component.html',
    styleUrl: './splash-screen.component.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SplashScreenComponent implements AfterViewInit {
    protected readonly phrases = PHRASES;
    protected readonly splash = inject(SplashScreenService);

    protected readonly currentPhraseIndex = signal(0);
    protected readonly phraseVisible = signal(true);
    protected readonly progress = signal(0);

    constructor() {
        const destroyRef = inject(DestroyRef);

        // Ротация фраз с плавным fade (как в макете)
        const rotationTimer = setInterval(() => {
            this.phraseVisible.set(false);
            setTimeout(() => {
                this.currentPhraseIndex.update((index) => (index + 1) % this.phrases.length);
                this.phraseVisible.set(true);
            }, PHRASE_FADE_MS);
        }, PHRASE_ROTATION_MS);

        // Прогресс: easeOutCubic от момента открытия страницы (как в макете и статическом сплэше),
        // 100% при скрытии. Синхронизировано со статическим сплэшем в index.html — без скачка.
        const pageOpenTs = pageOpenTimestamp();
        const progressTimer = setInterval(() => {
            if (this.splash.fadingOut()) {
                this.progress.set(100);
                clearInterval(progressTimer);
                return;
            }
            const t = Math.min(1, (Date.now() - pageOpenTs) / PROGRESS_DURATION_MS);
            this.progress.set(PROGRESS_TARGET_PERCENT * (1 - Math.pow(1 - t, 3)));
        }, PROGRESS_TICK_MS);

        destroyRef.onDestroy(() => {
            clearInterval(rotationTimer);
            clearInterval(progressTimer);
        });
    }

    /**
     * После отрисовки компонентного сплэша плавно убирает статический из index.html
     * (он отрисуется мгновенно до загрузки Angular, компонент подхватывает без визуального скачка).
     */
    ngAfterViewInit(): void {
        if (typeof document === 'undefined') {
            return;
        }
        const staticSplash = document.getElementById('static-splash');
        if (!staticSplash) {
            return;
        }
        staticSplash.classList.add('ss-hiding');
        setTimeout(() => staticSplash.remove(), STATIC_SPLASH_FADE_MS);
    }

    protected get currentPhrase(): SplashPhrase {
        return this.phrases[this.currentPhraseIndex()];
    }

    protected get progressLabel(): string {
        return this.progress() >= 100 ? 'Почти готово! ✓' : `Загрузка... ${Math.round(this.progress())}%`;
    }
}
