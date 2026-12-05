import { Pipe, PipeTransform } from '@angular/core';
import { formatNumber } from '@angular/common';
import { Currency } from '../enums/currency';


@Pipe({
    name: 'price',
    standalone: false,
})
export class PricePipe implements PipeTransform {
    transform(value: number | null | undefined, currency: Currency = null): string {
        if (value === null || value === undefined || isNaN(value)) {
            return '';
        }

        // Формируем строку правил для Angular: '1.0-0' при 0, '1.2-2' при 2 и т.д.
        const digitsInfo = `1.${2}-${2}`;
        const formatted = formatNumber(value, 'en-US', digitsInfo);

        if (currency) {
            return `${formatted} ${currency}`;
        }

        return formatted;
    }
}
