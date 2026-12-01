import { PriceDropItem } from './price.drop.item';


export class PricesDropSummary {
    lastUpdateDate: Date;
    trackedItemsCount: number;
    items: Array<PriceDropItem>;


    constructor(lastUpdateDate: Date, trackedItemsCount: number, items: Array<PriceDropItem>) {
        this.lastUpdateDate = lastUpdateDate;
        this.trackedItemsCount = trackedItemsCount;
        this.items = items;
    }


    static fromJson(json: any): PricesDropSummary {
        return new PricesDropSummary(new Date(json.lastUpdateDate), json.trackedItemsCount, PriceDropItem.fromJsonArray(json.items));
    }
}
