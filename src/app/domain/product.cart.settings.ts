import { Location } from './location';
import { TransportationMode } from '../enums/transportation.mode';
import { EnumUtil } from '../util/enum.util';


export class ProductCartSettings {
    location: Location;
    maxShopsCount: number;
    maxShoppingTimeMinutes: number;
    transportationMode: TransportationMode;
    minDiscountAmountForAdditionalShop: number;
    excludedShopIds: Array<number>;


    constructor(location: Location, maxShopsCount: number, maxShoppingTimeMinutes: number, transportationMode: TransportationMode,
        minDiscountAmountForAdditionalShop: number, excludedShopIds: Array<number>)
    {
        this.location = location;
        this.maxShopsCount = maxShopsCount;
        this.maxShoppingTimeMinutes = maxShoppingTimeMinutes;
        this.transportationMode = transportationMode;
        this.minDiscountAmountForAdditionalShop = minDiscountAmountForAdditionalShop;
        this.excludedShopIds = excludedShopIds;
    }


    clone(): ProductCartSettings {
        const location: Location = (this.location) ? new Location(this.location.latitude, this.location.longitude) : null;
        const excludedShopIds: Array<number> = (this.excludedShopIds) ? [...this.excludedShopIds] : null;

        return new ProductCartSettings(location, this.maxShopsCount, this.maxShoppingTimeMinutes, this.transportationMode,
            this.minDiscountAmountForAdditionalShop, excludedShopIds);
    }


    static fromJson(json: any): ProductCartSettings {
        const location: Location = (json.location) ? Location.fromJson(json.location) : null;
        const maxShopsCount: number = (json.maxShopsCount) ? json.maxShopsCount : null;
        const maxShoppingTimeMinutes: number = (json.maxShoppingTimeMinutes) ? json.maxShoppingTimeMinutes : null;
        const transportationMode: TransportationMode = (json.transportationMode) ? EnumUtil.toEnumValue(TransportationMode, json.transportationMode) : null;
        const minDiscountAmountForAdditionalShop: number = (json.minDiscountAmountForAdditionalShop) ? json.minDiscountAmountForAdditionalShop : null;
        const excludedShopIds: Array<number> = (json.excludedShopIds) ? json.excludedShopIds : null;

        return new ProductCartSettings(location, maxShopsCount, maxShoppingTimeMinutes, transportationMode,
            minDiscountAmountForAdditionalShop, excludedShopIds);
    }
}
