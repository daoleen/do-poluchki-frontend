import { GroceryProduct } from './grocery.product';
import { ShopDivision } from './shop.division';
import { Currency } from '../enums/currency';
import { EnumUtil } from '../util/enum.util';


export class GroceryShopProduct {
    product: GroceryProduct;
    shopDivision: ShopDivision;
    price: number;
    oldPrice: number;
    currency: Currency;
    discountPercent: number;
    date: Date;


    constructor(product: GroceryProduct, shopDivision: ShopDivision, price: number, oldPrice: number, currency: Currency,
        discountPercent: number, date: Date)
    {
        this.product = product;
        this.shopDivision = shopDivision;
        this.price = price;
        this.oldPrice = oldPrice;
        this.currency = currency;
        this.discountPercent = discountPercent;
        this.date = date;
    }


    static fromJson(json: any): GroceryShopProduct {
        return new GroceryShopProduct(GroceryProduct.fromJson(json.product), ShopDivision.fromJson(json.shopDivision), json.price,
            json.oldPrice, EnumUtil.toEnumValue(Currency, json.currency), json.discountPercent, new Date(json.date));
    }


    static fromJsonArray(jsonArray: any): Array<GroceryShopProduct> {
        const result: Array<GroceryShopProduct> = [];

        for (const record of jsonArray) {
            result.push(GroceryShopProduct.fromJson(record));
        }

        return result;
    }
}
