import { ShopDivision } from './shop.division';
import { Currency } from '../enums/currency';
import { EnumUtil } from '../util/enum.util';


export class GroceryProductShopDivisionPrice {
    productId: number;
    shopDivision: ShopDivision;
    price: number;
    currency: Currency;


    constructor(productId: number, shopDivision: ShopDivision, price: number, currency: Currency) {
        this.productId = productId;
        this.shopDivision = shopDivision;
        this.price = price;
        this.currency = currency;
    }


    static fromJson(json: any): GroceryProductShopDivisionPrice {
        return new GroceryProductShopDivisionPrice(json.productId, ShopDivision.fromJson(json.shopDivision), json.price,
            EnumUtil.toEnumValue(Currency, json.currency));
    }


    static fromJsonArray(jsonArray: any): Array<GroceryProductShopDivisionPrice> {
        const result: Array<GroceryProductShopDivisionPrice> = [];

        for (const record of jsonArray) {
            result.push(GroceryProductShopDivisionPrice.fromJson(record));
        }

        return result;
    }
}
