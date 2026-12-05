import { ShopDivision } from '../domain/shop.division';
import { ShoppingCartItem } from '../domain/shopping.cart.item';


export class ShoppingCartShopItems {
    shopDivision: ShopDivision;
    items: Array<ShoppingCartItem>;


    constructor(shopDivision: ShopDivision, items: Array<ShoppingCartItem>) {
        this.shopDivision = shopDivision;
        this.items = items;
    }


    get productsCount(): number {
        return this.items.map((item: ShoppingCartItem) => item.count)
            .reduce((acc: number, sum: number) => acc + sum, 0);
    }


    get itemsTotalSum(): number {
        return this.items.map((item: ShoppingCartItem) => item.count * item.product.price)
            .reduce((acc: number, amount: number) => acc + amount, 0);
    }
}