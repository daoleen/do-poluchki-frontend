import { MarketplaceType } from '../enums/marketplace.type';
import { EnumUtil } from '../util/enum.util';
import { Currency } from '../enums/currency';


export class MarketplaceProduct {
    id: number;
    articleNo: string;
    name: string;
    marketplaceType: MarketplaceType;
    photo: string;
    subtitle: string;
    price: number;
    oldPrice: number;
    targetPrice: number;
    currency: Currency;
    discountPercent: number;
    createdDate: Date;


    constructor(id: number, articleNo: string, name: string, marketplaceType: MarketplaceType, photo: string, subtitle: string,
        price: number, oldPrice: number, targetPrice: number, currency: Currency, discountPercent: number, createdDate: Date)
    {
        this.id = id;
        this.articleNo = articleNo;
        this.name = name;
        this.marketplaceType = marketplaceType;
        this.photo = photo;
        this.subtitle = subtitle;
        this.price = price;
        this.oldPrice = oldPrice;
        this.targetPrice = targetPrice;
        this.currency = currency;
        this.discountPercent = discountPercent;
        this.createdDate = createdDate;
    }


    static fromJson(json: any): MarketplaceProduct {
        return new MarketplaceProduct(json.id, json.articleNo, json.name, EnumUtil.toEnumValue(MarketplaceType, json.marketplaceType),
            json.photo, json.subtitle, json.price, json.oldPrice, json.targetPrice, EnumUtil.toEnumValue(Currency, json.currency),
            json.discountPercent, new Date(json.createdDate));
    }


    static fromJsonArray(jsonArray: any): Array<MarketplaceProduct> {
        const result: Array<MarketplaceProduct> = [];

        for (const record of jsonArray) {
            result.push(MarketplaceProduct.fromJson(record));
        }

        return result;
    }


    get targetPriceReached(): boolean {
        if (!this.targetPrice) {
            return false;
        }

        return this.price <= this.targetPrice;
    }
}
