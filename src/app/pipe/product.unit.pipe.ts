import { Pipe, PipeTransform } from '@angular/core';
import { ProductUnit } from '../enums/product.unit';
import { formatNumber } from '@angular/common';


@Pipe({
    name: 'productUnit',
    standalone: false,
})
export class ProductUnitPipe implements PipeTransform {
    transform(count: number, unit: ProductUnit): string {
        switch (unit) {
            case ProductUnit.GRAM:
                if (count < 1000) {
                    return `${count} г.`;
                }
                return `${this.formatCount(count / 1000)} кг.`;

            case ProductUnit.MILLILITER:
                if (count < 1000) {
                    return `${count} мл.`
                }
                return `${this.formatCount(count / 1000)} л.`

            case ProductUnit.MILLIMETR:
                if (count < 10) {
                    return `${count} мм.`;
                }

                if (count < 1000) {
                    return `${this.formatCount(count / 100)} см.`;
                }

                return `${this.formatCount(count / 1000)} м.`;
        }
    }


    private formatCount(count: number): string {
        return formatNumber(count, 'en-US', '1.0-1');
    }
}
