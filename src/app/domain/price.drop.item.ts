import { Currency } from '../enums/currency';
import { EnumUtil } from '../util/enum.util';


export class PriceDropItem {
    name: string;
    description: string;
    marketplace: string;
    price: number;
    oldPrice: number;
    currency: Currency;
    discountPercent: number;
    image: string;
    goalPriceReached: boolean;


    constructor(name: string, description: string, marketplace: string, price: number, oldPrice: number, currency: Currency,
        discountPercent: number, image: string, goalPriceReached: boolean)
    {
        this.name = name;
        this.description = description;
        this.marketplace = marketplace;
        this.price = price;
        this.oldPrice = oldPrice;
        this.currency = currency;
        this.discountPercent = discountPercent;
        this.image = image;
        this.goalPriceReached = goalPriceReached;
    }


    static fromJson(json: any): PriceDropItem {
        return new PriceDropItem(json.name, json.description, json.marketplace, json.price, json.oldPrice,
            EnumUtil.toEnumValue(Currency, json.currency), json.discountPercent, json.image, json.goalPriceReached);
    }


    static fromJsonArray(jsonArray: any): Array<PriceDropItem> {
        const content: Array<PriceDropItem> = [];

        for (const record of jsonArray) {
            content.push(PriceDropItem.fromJson(record));
        }

        return content;
    }
}
