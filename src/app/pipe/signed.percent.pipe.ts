import { Pipe, PipeTransform } from '@angular/core';
import { formatNumber } from '@angular/common';


@Pipe({
    name: 'signedPercent',
    standalone: false,
})
export class SignedPercentPipe implements PipeTransform {
    transform(value: number | null | undefined, fractionDigits: number = 0): string {
        if (value === null || value === undefined || isNaN(value)) {
            return '';
        }

        // Формируем строку правил для Angular: '1.0-0' при 0, '1.2-2' при 2 и т.д.
        const digitsInfo = `1.${fractionDigits}-${fractionDigits}`;
        const formatted = formatNumber(value, 'en-US', digitsInfo);
        const sign = value > 0 ? '+' : '';

        return `${sign}${formatted}%`;
    }
}
