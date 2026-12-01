import { Month } from '../enums/month';
import { Currency } from '../enums/currency';
import { SavingsStoreSummary } from './savings.store.summary';
import { EnumUtil } from '../util/enum.util';


export class SavingsSummary {
    month: Month;
    savings: number;
    currency: Currency;
    dynamics: number;

    storeSavings: Array<SavingsStoreSummary>;


    constructor(month: Month, savings: number, currency: Currency, dynamics: number, storeSavings: Array<SavingsStoreSummary>) {
        this.month = month;
        this.savings = savings;
        this.currency = currency;
        this.dynamics = dynamics;
        this.storeSavings = storeSavings;
    }


    static fromJson(json: any): SavingsSummary {
        const month: Month = EnumUtil.toEnumValue(Month, json.month);
        const currency: Currency = EnumUtil.toEnumValue(Currency, json.currency);
        const storeSavings: Array<SavingsStoreSummary> = SavingsStoreSummary.fromJsonArray(json.storeSavings);

        return new SavingsSummary(month, json.savings, currency, json.dynamics, storeSavings);
    }
}