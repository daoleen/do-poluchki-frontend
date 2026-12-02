import { MarketplaceType } from '../enums/marketplace.type';
import { EnumUtil } from '../util/enum.util';


export class ConnectedMarketplaceInfo {
    type: MarketplaceType;
    trackingItemsCount: number;


    constructor(type: MarketplaceType, trackingItemsCount: number) {
        this.type = type;
        this.trackingItemsCount = trackingItemsCount;
    }


    static fromJson(json: any): ConnectedMarketplaceInfo {
        const type: MarketplaceType = EnumUtil.toEnumValue(MarketplaceType, json.type);
        return new ConnectedMarketplaceInfo(type, json.trackingItemsCount);
    }


    static fromJsonArray(jsonArray: any): Array<ConnectedMarketplaceInfo> {
        const result: Array<ConnectedMarketplaceInfo> = [];

        for (const record of jsonArray) {
            result.push(ConnectedMarketplaceInfo.fromJson(record));
        }

        return result;
    }
}
