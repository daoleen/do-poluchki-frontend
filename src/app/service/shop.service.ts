import { Service } from '@angular/core';
import { Shop } from '../domain/shop';
import { Observable, of } from 'rxjs';
import { ShopDivision } from '../domain/shop.division';
import { GroceryProductCategory } from '../domain/grocery.product.category';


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
        new ShopDivision(1, ShopService.AVAILABLE_SHOPS[0], 'Минск, Казинца, 12А', '07:00–23:00'),
        new ShopDivision(2, ShopService.AVAILABLE_SHOPS[1], 'Минск, Коласа, 17А', '10:00–12:00')
    ]


    public static AVAILABLE_PRODUCT_CATEGORIES: Array<GroceryProductCategory> = [
        new GroceryProductCategory(1, 'Молочное', '/assets/images/collector/history-milk.svg'),
        new GroceryProductCategory(2, 'Мясо и рыба', null),
        new GroceryProductCategory(3, 'Овощи и фрукты', null),
        new GroceryProductCategory(4, 'Хлеб и бакалея', '/assets/images/collector/history-bread.svg'),
        new GroceryProductCategory(5, 'Другое', null),
    ];


    getAvailableShops(): Observable<Array<Shop>> {
        return of(ShopService.AVAILABLE_SHOPS);
    }


    getAvailableShopDivisions(shopId: number): Observable<Array<ShopDivision>> {
        return of([ShopService.AVAILABLE_SHOP_DIVISIONS[shopId - 1]]);
    }

}
