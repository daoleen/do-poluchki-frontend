import { Pipe, PipeTransform } from '@angular/core';


@Pipe({
    name: 'relativeDate',
    standalone: false,
})
export class RelativeDatePipe implements PipeTransform {
    transform(date: Date): string {
        if (!date) {
            return '';
        }

        // Обнуляем время для корректного сравнения календарных дней
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const yesterday = new Date(today);
        yesterday.setDate(today.getDate() - 1);

        const targetDate = new Date(date);
        targetDate.setHours(0, 0, 0, 0);

        if (targetDate.getTime() === today.getTime()) {
            return 'сегодня';
        }

        if (targetDate.getTime() === yesterday.getTime()) {
            return 'вчера';
        }

        return this.formatDate(date);
    }


    private formatDate(date: Date): string {
        const day = String(date.getDate()).padStart(2, '0');
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const year = date.getFullYear();

        return `${day}.${month}.${year}`;
    }
}
