import { PriceCollectMethodType } from '../enums/price.collect.method.type';
import { EnumUtil } from '../util/enum.util';

export class PriceCollectMethod {
    title: string;
    description: string;
    type: PriceCollectMethodType;
    icon: string;
    reward: number;


    constructor(title: string, description: string, type: PriceCollectMethodType, icon: string, reward: number) {
        this.title = title;
        this.description = description;
        this.type = type;
        this.icon = icon;
        this.reward = reward;
    }


    static fromJson(json: any): PriceCollectMethod {
        return new PriceCollectMethod(json.title, json.description, EnumUtil.toEnumValue(PriceCollectMethodType, json.type),
            json.icon, json.reward);
    }


    static fromJsonArray(jsonArray: any): Array<PriceCollectMethod> {
        const result: Array<PriceCollectMethod> = [];

        for (const record of jsonArray) {
            result.push(PriceCollectMethod.fromJson(record));
        }

        return result;
    }
}
