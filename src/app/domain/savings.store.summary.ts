export class SavingsStoreSummary {
    shop: string;
    amount: number;
    percent: number;


    constructor(shop: string, amount: number, percent: number) {
        this.shop = shop;
        this.amount = amount;
        this.percent = percent;
    }


    static fromJson(json: any): SavingsStoreSummary {
        return new SavingsStoreSummary(json.shop, json.amount, json.percent);
    }


    static fromJsonArray(jsonArray: any): Array<SavingsStoreSummary> {
        const result: Array<SavingsStoreSummary> = [];

        for (const record of jsonArray) {
            result.push(SavingsStoreSummary.fromJson(record));
        }

        return result;
    }
}
