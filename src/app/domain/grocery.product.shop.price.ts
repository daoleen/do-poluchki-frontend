import { ShopDivision } from './shop.division';
import { Currency } from '../enums/currency';
import { EnumUtil } from '../util/enum.util';


export class GroceryProductShopPrice {
    groceryProductId: number;
    shopDivision: ShopDivision;
    price: number;
    currency: Currency;
    date: Date;


    constructor(groceryProductId: number, shopDivision: ShopDivision, price: number, currency: Currency, date: Date) {
        this.groceryProductId = groceryProductId;
        this.shopDivision = shopDivision;
        this.price = price;
        this.currency = currency;
        this.date = date;
    }


    static fromJson(json: any): GroceryProductShopPrice {
        return new GroceryProductShopPrice(json.groceryProductId, ShopDivision.fromJson(json.shopDivision), json.price,
            EnumUtil.toEnumValue(Currency, json.currency), new Date(json.date));
    }


    static fromJsonArray(jsonArray: any): Array<GroceryProductShopPrice> {
        const result: Array<GroceryProductShopPrice> = [];

        for (const record of jsonArray) {
            result.push(GroceryProductShopPrice.fromJson(record));
        }

        return result;
    }
}
