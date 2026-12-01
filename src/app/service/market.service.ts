import { Service } from '@angular/core';
import { Observable, of } from 'rxjs';
import { PricesDropSummary } from '../domain/prices.drop.summary';
import { PriceDropItem } from '../domain/price.drop.item';
import { Currency } from '../enums/currency';


@Service()
export class MarketService {

    getPricesDropSummary(): Observable<PricesDropSummary> {
        // TODO: not implemented
        const currentDate = new Date();
        const lastUpdatedDate = new Date(currentDate.getTime() - 5);// * 60_000);
        const res = new PricesDropSummary(lastUpdatedDate, 12, [
            new PriceDropItem('Беспроводные наушники', 'Soundcore R50i', 'Ozon', 69.90, 89.90, Currency.BYN, 22, 'http://10.10.0.6:4200/assets/product-headphones.png', true),
            new PriceDropItem('Кофе Lavazza Crema e Aroma', 'В зёрнах, 1 кг', 'Wildberries', 34.50, 42.80, Currency.BYN, 19, 'http://10.10.0.6:4200/assets/product-coffee.png', true),
        ]);
        return of(res);
    }

}
