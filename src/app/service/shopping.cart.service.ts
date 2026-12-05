import { Service } from '@angular/core';
import { Observable, of } from 'rxjs';
import { ShoppingCartInfo } from '../domain/shopping.cart.info';
import { Currency } from '../enums/currency';
import { ShoppingCart } from '../domain/shopping.cart';
import { ShoppingCartItem } from '../domain/shopping.cart.item';
import { GroceryShopProduct } from '../domain/grocery.shop.product';
import { GroceryProduct } from '../domain/grocery.product';
import { ProductUnit } from '../enums/product.unit';
import { ShopDivision } from '../domain/shop.division';
import { Shop } from '../domain/shop';
import { GroceryProductShopPrice } from '../domain/grocery.product.shop.price';
import { Location } from '@angular/common';


@Service()
export class ShoppingCartService {

    getShoppingCart(): Observable<ShoppingCart> {
        // TODO: not implemented
        const items: Array<ShoppingCartItem> = [
            new ShoppingCartItem(
                new GroceryShopProduct(
                    new GroceryProduct(1, 23123829138091, 'Молоко 3.2%', null, 'Вкусное молоко от Савушки', ProductUnit.MILLILITER, 1000, 'Савушкин, Витебска обл.', new Date()),
                    new ShopDivision(1, new Shop(1, 'Евроопт', '/assets/icons/shops/evroopt.ico'), 'Минск, Казинца, 12А'),
                    2.89, 2.68, Currency.BYN, 1, new Date()
                ),
                2, 2.99, 2.82, new Date()
            ),
            new ShoppingCartItem(
                new GroceryShopProduct(
                    new GroceryProduct(2, 2312312338091, 'Хлебушек', null, 'Вкусный хлебушек', ProductUnit.GRAM, 350, 'Минский хлебопекарня, ул. Горецкого, 52А', new Date()),
                    new ShopDivision(2, new Shop(2, 'Копеечка', '/assets/icons/shops/kopeechka.ico'), 'Минск, Коласа, 17А'),
                    1.89, 3.68, Currency.BYN, 10, new Date()
                ),
                1, 1.90, 1.89, new Date()
            ),
            new ShoppingCartItem(
                new GroceryShopProduct(
                    new GroceryProduct(3, 230002338091, 'Кефирчик', null, 'Вкусный кефир', ProductUnit.GRAM, 350, 'Минский кефир, ул. Гор, 12', new Date()),
                    new ShopDivision(2, new Shop(2, 'Копеечка', '/assets/icons/shops/kopeechka.ico'), 'Минск, Коласа, 17А'),
                    1.89, 3.68, Currency.BYN, 10, new Date()
                ),
                3, 1.90, 1.89, new Date()
            )
        ];

        const currentDate = new Date();
        const cart: ShoppingCart = new ShoppingCart(items, new Date(currentDate.getTime() + 17 * 60*60000));
        return of(cart);
    }


    getProductPricesInShops(productIds: Array<number>, location: Location = null): Observable<Array<GroceryProductShopPrice>> {
        // should use location in backend

        const evrooptSd = new ShopDivision(1, new Shop(1, 'Евроопт', '/assets/icons/shops/evroopt.ico'), 'Минск, Казинца, 12А');
        const kopeechkaSd = new ShopDivision(2, new Shop(2, 'Копеечка', '/assets/icons/shops/kopeechka.ico'), 'Минск, Коласа, 17А');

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

}
