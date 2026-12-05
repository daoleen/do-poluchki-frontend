import { Service } from '@angular/core';
import { Observable, of } from 'rxjs';
import { PricesDropSummary } from '../domain/prices.drop.summary';
import { PriceDropItem } from '../domain/price.drop.item';
import { Currency } from '../enums/currency';
import { MarketplaceType } from '../enums/marketplace.type';
import { ConnectedMarketplaceInfo } from '../domain/connected.marketplace.info';
import { Pageable } from '../domain/pageable';
import { Slice } from '../domain/slice';
import { MarketplaceProduct } from '../domain/marketplace.product';
import { Sort } from '../domain/sort';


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


    getConnectedMarketplaces(): Observable<Array<ConnectedMarketplaceInfo>> {
        // TODO not implemented
        const none: Array<MarketplaceType> = [];
        const ozonws: Array<ConnectedMarketplaceInfo> = [
            new ConnectedMarketplaceInfo(MarketplaceType.OZON, 7),
            new ConnectedMarketplaceInfo(MarketplaceType.WILDBERRIES, 5)
        ];
        // const all =  [MarketplaceType.OZON, MarketplaceType.WILDBERRIES, MarketplaceType.VEK21];
        return of(ozonws);
    }


    getMarketplaceProducts(marketplaceType: MarketplaceType|null, pageable: Pageable): Observable<Slice<MarketplaceProduct>> {
        // TODO: not implemented
        const products = [
            new MarketplaceProduct(1, '1', 'Soundcore R50i', MarketplaceType.OZON, '/assets/product-headphones.png', 'Беспроводные наушники', 69.90, 89.90, 70.01, Currency.BYN, -22, new Date()),
            new MarketplaceProduct(2, '1', 'Чехол для iPhone 15 силиконовый MagSafe', MarketplaceType.OZON, '/assets/product-placeholder.svg', '', 28.40, 26.52, 27.10, Currency.BYN, -18, new Date()),
            new MarketplaceProduct(3, '1', 'Крем для лица увлажняющий CeraVe 52 мл', MarketplaceType.WILDBERRIES, '/assets/product-coffee.png', 'Lavazza Crema e Aroma в зёрнах, 1 кг', 59.90, 89.90, null, Currency.BYN, -22, new Date()),
            new MarketplaceProduct(4, '1', 'Крем для лица увлажняющий CeraVe 52 мл', MarketplaceType.WILDBERRIES, '/assets/product-coffee.png', 'Lavazza Crema e Aroma в зёрнах, 1 кг', 59.90, 89.90, null, Currency.BYN, -22, new Date()),
            new MarketplaceProduct(5, '1', 'Крем для лица увлажняющий CeraVe 52 мл', MarketplaceType.WILDBERRIES, '/assets/product-coffee.png', 'Lavazza Crema e Aroma в зёрнах, 1 кг', 59.90, 89.90, null, Currency.BYN, -22, new Date()),
            new MarketplaceProduct(6, '1', 'Крем для лица увлажняющий CeraVe 52 мл', MarketplaceType.WILDBERRIES, '/assets/product-coffee.png', 'Lavazza Crema e Aroma в зёрнах, 1 кг', 59.90, 89.90, 61.02, Currency.BYN, -22, new Date()),
            new MarketplaceProduct(7, '1', 'Крем для лица увлажняющий CeraVe 52 мл', MarketplaceType.WILDBERRIES, '/assets/product-coffee.png', 'Lavazza Crema e Aroma в зёрнах, 1 кг', 59.90, 89.90, null, Currency.BYN, -22, new Date()),
            new MarketplaceProduct(8, '1', 'Крем для лица увлажняющий CeraVe 52 мл', MarketplaceType.WILDBERRIES, '/assets/product-coffee.png', 'Lavazza Crema e Aroma в зёрнах, 1 кг', 59.90, 89.90, null, Currency.BYN, -22, new Date()),
            new MarketplaceProduct(9, '1', 'Крем для лица увлажняющий CeraVe 52 мл', MarketplaceType.WILDBERRIES, '/assets/product-coffee.png', 'Lavazza Crema e Aroma в зёрнах, 1 кг', 59.90, 89.90, null, Currency.BYN, -22, new Date())
        ];

        const startIdx = pageable.page * pageable.size;
        const endIdx = startIdx + pageable.size;
        const hasNext: boolean = products.length > endIdx + 1;
        const content = products.slice(startIdx, endIdx);

        const slice: Slice<MarketplaceProduct> = new Slice(content, pageable.size, pageable.page, true, new Sort(pageable.sort, pageable.direction));
        return of(slice);
    }

}
