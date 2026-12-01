import { ChangeDetectorRef, OnDestroy, Pipe, PipeTransform, inject } from '@angular/core';


@Pipe({
    name: 'timeAgo',
    standalone: false,
    pure: false
})
export class TimeAgoPipe implements PipeTransform, OnDestroy {
    private cdRef = inject(ChangeDetectorRef);
    private timer: ReturnType<typeof setTimeout> | null = null;
    private lastValue: Date | string | number | null | undefined;
    private lastText = '';


    ngOnDestroy(): void {
        this.clearTimer();
    }


    transform(value: Date | string | number | null | undefined): string {
        if (!value) {
            this.clearTimer();
            return '';
        }

        if (value !== this.lastValue) {
            this.lastValue = value;
            this.clearTimer();
        }

        const date = value instanceof Date ? value : new Date(value);
        const now = new Date();
        const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);

        this.scheduleUpdate(diffInSeconds);

        if (diffInSeconds < 5) {
            this.lastText = 'только что';
            return this.lastText;
        }

        const intervals: { seconds: number; forms: [string, string, string] }[] = [
            { seconds: 31536000, forms: ['год', 'года', 'лет'] },
            { seconds: 2592000,  forms: ['месяц', 'месяца', 'месяцев'] },
            { seconds: 86400,    forms: ['день', 'дня', 'дней'] },
            { seconds: 3600,     forms: ['час', 'часа', 'часов'] },
            { seconds: 60,       forms: ['минуту', 'минуты', 'минут'] },
            { seconds: 1,        forms: ['секунду', 'секунды', 'секунд'] }
        ];

        for (const interval of intervals) {
            const count = Math.floor(diffInSeconds / interval.seconds);
            if (count >= 1) {
                this.lastText = `${count} ${this.pluralize(count, interval.forms)} назад`;
                return this.lastText;
            }
        }

        return this.lastText;
    }


    private scheduleUpdate(diffInSeconds: number): void {
        if (this.timer) {
            return;
        }

        let refreshIntervalMs = 5000;
        if (diffInSeconds >= 5000) {
            refreshIntervalMs = 15000;
        } else if (diffInSeconds >= 86400) {
            refreshIntervalMs = 3600000;
        } else if (diffInSeconds >= 3600) {
            refreshIntervalMs = 60000;
        } else if (diffInSeconds >= 60) {
            refreshIntervalMs = 15000;
        }

        this.timer = setTimeout(() => {
            this.timer = null;
            this.cdRef.markForCheck();
        }, refreshIntervalMs);
    }


    private clearTimer(): void {
        if (this.timer) {
            clearTimeout(this.timer);
            this.timer = null;
        }
    }


    private pluralize(count: number, forms: [string, string, string]): string {
        const mod100 = count % 100;
        const mod10 = count % 10;

        if (mod100 > 10 && mod100 < 20) {
            return forms[2]; // 5–20, 11–14: «дней», «часов», «минут»
        }
        if (mod10 > 1 && mod10 < 5) {
            return forms[1]; // 2–4: «дня», «часа», «минуты»
        }
        if (mod10 === 1) {
            return forms[0]; // 1: «день», «час», «минуту»
        }
        return forms[2]; // 0, 5–9: «дней», «часов», «минут»
    }
}
