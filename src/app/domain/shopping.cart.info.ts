import { Currency } from '../enums/currency';
import { EnumUtil } from '../util/enum.util';


export class ShoppingCartInfo {
    count: number;
    amount: number;
    currency: Currency;


    constructor(count: number, amount: number, currency: Currency) {
        this.count = count;
        this.amount = amount;
        this.currency = currency;
    }


    static fromJson(json: any): ShoppingCartInfo {
        return new ShoppingCartInfo(json.count, json.amount, EnumUtil.toEnumValue(Currency, json.currency));
    }
}
