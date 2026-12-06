import { Injectable, computed, signal } from '@angular/core';
import { timer } from 'rxjs';

/** Минимальное время показа SplashScreen (по ТЗ DP-5). */
export const SPLASH_MIN_DURATION_MS = 5000;
/** Длительность fade-out анимации скрытия. */
export const SPLASH_FADE_DURATION_MS = 600;

/**
 * Момент открытия страницы, проставляемый скриптом в index.html до загрузки Angular.
 * Позволяет отсчитывать минимальные 5 секунд от старта страницы, а не от бутстрапа Angular.
 */
export function pageOpenTimestamp(): number {
    const ts = (globalThis as any).__SPLASH_START_TS;
    return typeof ts === 'number' ? ts : Date.now();
}

/**
 * Управление состоянием экрана предзагрузки.
 *
 * SplashScreen показывается сразу при старте приложения и скрывается,
 * когда одновременно выполнены два условия:
 *  - прошло не менее {@link SPLASH_MIN_DURATION_MS};
 *  - приложение сообщило о готовности через {@link markAppReady}.
 *
 * Если приложение готово раньше 5 секунд — SplashScreen удерживается до 5 секунд.
 * Если инициализация длится дольше — скрытие происходит сразу после готовности.
 */
@Injectable({ providedIn: 'root' })
export class SplashScreenService {
    private readonly minTimeElapsed = signal(false);
    private readonly appReady = signal(false);
    private readonly fading = signal(false);
    private readonly hidden = signal(false);

    /** Рендерить ли SplashScreen в DOM. */
    readonly show = computed(() => !this.hidden());
    /** Применять ли fade-out (класс --hiding). */
    readonly fadingOut = computed(() => this.fading());


    constructor() {
        // Минимум 5 секунд считается от момента открытия страницы (index.html),
        // пока бандлы Angular могли грузиться в фоне под статическим сплэшем.
        const remaining = Math.max(0, SPLASH_MIN_DURATION_MS - (Date.now() - pageOpenTimestamp()));
        timer(remaining).subscribe(() => {
            this.minTimeElapsed.set(true);
            this.tryHide();
        });
    }


    /** Сообщает, что приложение готово к показу основного интерфейса. */
    markAppReady(): void {
        this.appReady.set(true);
        this.tryHide();
    }


    private tryHide(): void {
        if (this.fading() || !this.minTimeElapsed() || !this.appReady()) {
            return;
        }

        this.fading.set(true);
        setTimeout(() => this.hidden.set(true), SPLASH_FADE_DURATION_MS);
    }
}
