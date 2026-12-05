import { GroceryShopProduct } from './grocery.shop.product';


export class ShoppingCartItem {
    product: GroceryShopProduct;
    count: number;
    maxProductPrice: number;    // цена за этот товар в самом дорогом магазине
    minProductPrice: number;    // цена за этот товар в самом дешевом магазине
    createdDate: Date;


    constructor(product: GroceryShopProduct, count: number, maxProductPrice: number, minProductPrice: number, createdDate: Date) {
        this.product = product;
        this.count = count;
        this.maxProductPrice = maxProductPrice;
        this.minProductPrice = minProductPrice;
        this.createdDate = createdDate;
    }


    static fromJson(json: any): ShoppingCartItem {
        return new ShoppingCartItem(GroceryShopProduct.fromJson(json.product), json.count, json.maxProductPrice, json.minProductPrice,
            new Date(json.createdDate));
    }


    static fromJsonArray(jsonArray: any): Array<ShoppingCartItem> {
        const result: Array<ShoppingCartItem> = [];

        for (const record of jsonArray) {
            result.push(ShoppingCartItem.fromJson(record));
        }

        return result;
    }
}
