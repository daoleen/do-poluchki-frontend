import { Service } from '@angular/core';
import { Shop } from '../domain/shop';
import { Observable, of } from 'rxjs';
import { ShopDivision } from '../domain/shop.division';


@Service()
export class ShopService {

    // TODO: hardcoded values / not implemented service
    public static AVAILABLE_SHOPS: Array<Shop> = [
        new Shop(1, 'Евроопт', '/assets/icons/shops/evroopt.ico'),
        new Shop(2, 'Копеечка', '/assets/icons/shops/kopeechka.ico'),
        new Shop(3, 'Гиппо', null),
        new Shop(4, 'Санта', null),
        new Shop(5, 'Соседи', null),
    ];


    public static AVAILABLE_SHOP_DIVISIONS: Array<ShopDivision> = [
        new ShopDivision(1, ShopService.AVAILABLE_SHOPS[0], 'Минск, Казинца, 12А'),
        new ShopDivision(2, ShopService.AVAILABLE_SHOPS[1], 'Минск, Коласа, 17А'),

    ]


    getAvailableShops(): Observable<Array<Shop>> {
        return of(ShopService.AVAILABLE_SHOPS);
    }


    getAvailableShopDivisions(shopId: number): Observable<Array<ShopDivision>> {
        return of([ShopService.AVAILABLE_SHOP_DIVISIONS[shopId - 1]]);
    }

}
