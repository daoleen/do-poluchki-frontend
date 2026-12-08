import { Service } from '@angular/core';
import { Observable, of, timer } from 'rxjs';
import { map } from 'rxjs/operators';
import { ShoppingCartInfo } from '../domain/shopping.cart.info';
import { Currency } from '../enums/currency';
import { ShoppingCart } from '../domain/shopping.cart';
import { ShoppingCartItem } from '../domain/shopping.cart.item';
import { ShopDivision } from '../domain/shop.division';
import { Shop } from '../domain/shop';
import { GroceryProductShopPrice } from '../domain/grocery.product.shop.price';
import { Location } from '@angular/common';
import { ShopService } from './shop.service';
import { AbstractShoppingItem } from '../domain/abstract.shopping.item';
import { GroceryProductShoppingItem } from '../domain/grocery.product.shopping.item';
import { VirtualShoppingItem } from '../domain/virtual.shopping.item';
import { GroceryProductService } from './grocery.product.service';


@Service()
export class ShoppingCartService {

    getShoppingCart(): Observable<ShoppingCart> {
        // TODO: not implemented
        const items: Array<ShoppingCartItem> = [
            new ShoppingCartItem(
                GroceryProductService.AVAILABLE_GROCERY_SHOP_PRODUCTS[0],
                2, 2.99, 2.82, new Date()
            ),
            new ShoppingCartItem(
                GroceryProductService.AVAILABLE_GROCERY_SHOP_PRODUCTS[1],
                1, 1.90, 1.89, new Date()
            ),
            new ShoppingCartItem(
                GroceryProductService.AVAILABLE_GROCERY_SHOP_PRODUCTS[2],
                3, 1.90, 1.89, new Date()
            )
        ];

        const currentDate = new Date();
        const cart: ShoppingCart = new ShoppingCart(items, new Date(currentDate.getTime() + 17 * 60*60000));
        return of(cart);
    }


    getProductPricesInShops(productIds: Array<number>, location: Location = null): Observable<Array<GroceryProductShopPrice>> {
        // should use location in backend

        const evrooptSd = new ShopDivision(1, new Shop(1, 'Евроопт', '/assets/icons/shops/evroopt.ico'), 'Минск, Казинца, 12А', '07:00–23:00');
        const kopeechkaSd = new ShopDivision(2, new Shop(2, 'Копеечка', '/assets/icons/shops/kopeechka.ico'), 'Минск, Коласа, 17А', '12:00–17:00');

        const result: Array<GroceryProductShopPrice> = [
            new GroceryProductShopPrice(1, evrooptSd, 2.82, Currency.BYN, new Date()),
            new GroceryProductShopPrice(1, kopeechkaSd, 2.92, Currency.BYN, new Date()),
            new GroceryProductShopPrice(2, evrooptSd, 1.90, Currency.BYN, new Date()),
            new GroceryProductShopPrice(2, kopeechkaSd, 1.89, Currency.BYN, new Date())
        ];

        return of(result);  // TODO: not implemented
    }


    getShoppingCartInfo(): Observable<ShoppingCartInfo> {
        // TODO: not implemented
        const result = new ShoppingCartInfo(8, 82.30, Currency.BYN);
        return of(result);
    }


    /**
     * Возращает список желаемых покупок (это не список из тележки!), а просто заметки пользователя типа
     * что ему хочется купить. Эти заметки должны будут включать реальные товары из корзины, а также локальные товары
     * (просто заметки, товары, которых нет в базе)
     */
    getShoppingItems(): Observable<Array<AbstractShoppingItem>> {
        return new Observable<Array<AbstractShoppingItem>>((subscriber) => {
            this.getShoppingCart().subscribe({
                next: (cart: ShoppingCart) => {
                    const result: Array<AbstractShoppingItem> = [];

                    const shoppingItems: Array<GroceryProductShoppingItem> = cart.items.map((item: ShoppingCartItem) => {
                        return new GroceryProductShoppingItem(true, item.count, item.createdDate, item.product);
                    });

                    // TODO: тут еще нужно добавить локальных/виртуальный shoppingItems
                    const virtualItems: Array<VirtualShoppingItem> = [
                        new VirtualShoppingItem(true, 2, new Date(), 'Виртуальный хлебушек', ShopService.AVAILABLE_PRODUCT_CATEGORIES[1]),
                        new VirtualShoppingItem(false, 1, new Date(), 'Виртуальный крем', ShopService.AVAILABLE_PRODUCT_CATEGORIES[4]),
                        new VirtualShoppingItem(false, 7, new Date(), 'Виртуальное молоко', ShopService.AVAILABLE_PRODUCT_CATEGORIES[0])
                    ];

                    result.push(...shoppingItems, ...virtualItems);
                    subscriber.next(result);
                    subscriber.complete();
                }, error: (error: any) => {
                    subscriber.error(error);
                }
            });
        });
    }


    /**
     * Имитация добавления продукта в корзину
     * TODO: not implemented, должен добавить GroceryShopProduct с count в корзину на backend
     */
    addGroceryProductToCart(productId: number, shopDivisionId: number, count: number): Observable<boolean> {
        const ADD_TO_CART_DELAY_MS = 800;
        return timer(ADD_TO_CART_DELAY_MS).pipe(map(() => true));
    }

}
