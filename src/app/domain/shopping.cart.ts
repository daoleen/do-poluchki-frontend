import { ShoppingCartItem } from './shopping.cart.item';
import { Shop } from './shop';
import { Currency } from '../enums/currency';
import { ShoppingCartShopItems } from '../model/shopping.cart.shop.items';
import { ShopDivision } from './shop.division';


export class ShoppingCart {
    items: Array<ShoppingCartItem>;
    expirationDate: Date;


    constructor(items: Array<ShoppingCartItem>, expirationDate: Date) {
        this.items = items;
        this.expirationDate = expirationDate;
    }


    static fromJson(json: any): ShoppingCart {
        return new ShoppingCart(ShoppingCartItem.fromJsonArray(json.items), new Date(json.expirationDate));
    }


    get count(): number {
        return this.items.length;
    }


    get shopsCount(): number {
        return this.shops.length;
    }


    get shops(): Array<Shop> {
        const shops: Array<Shop> = this.items.map((item: ShoppingCartItem) => item.product.shopDivision.shop);
        const uniqueShops: Array<Shop> = Array.from(
            new Map(
                this.items.map((item: ShoppingCartItem) => {
                    const shop = item.product.shopDivision.shop;
                    return [shop.id, shop]; // Замените shop.id на ваше уникальное поле
                })
            ).values()
        );
        return uniqueShops;
    }

    get shopItemsList(): Array<ShoppingCartShopItems> {
        const map: Map<number, ShoppingCartShopItems> = new Map<number, ShoppingCartShopItems>(); // Map<shopDivisionId, ShoppingCartShopItems>

        for (const item of this.items) {
            const shopDivision: ShopDivision = item.product.shopDivision;

            if (!map.has(shopDivision.id)) {
                map.set(shopDivision.id, new ShoppingCartShopItems(shopDivision, []));
            }

            map.get(shopDivision.id).items.push(item);
        }

        return Array.from(map.values());
    }


    get totalSum(): number {
        return this.items.map((item: ShoppingCartItem) => item.count * item.product.price)
            .reduce((acc: number, amount: number) => acc + amount, 0);
    }


    get maxSum(): number {
        return this.items.map((item: ShoppingCartItem) => item.count * item.maxProductPrice)
            .reduce((acc: number, amount: number) => acc + amount, 0);
    }


    get economy(): number {
        return this.maxSum - this.totalSum;
    }


    get firstCurrency(): Currency {
        if (!this.items.length) {
            return null;
        }

        return this.items[0].product.currency;
    }
}
