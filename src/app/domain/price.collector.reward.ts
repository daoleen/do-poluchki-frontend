import { PriceCollectMethodType } from '../enums/price.collect.method.type';
import { ShopDivision } from './shop.division';
import { GroceryProduct } from './grocery.product';
import { EnumUtil } from '../util/enum.util';


export class PriceCollectorReward {
    type: PriceCollectMethodType;
    shopDivision: ShopDivision;
    groceryProduct: GroceryProduct; // может быть null
    checkProductsCount: number;
    image: string;
    reward: number;
    date: Date;


    constructor(type: PriceCollectMethodType, shopDivision: ShopDivision, groceryProduct: GroceryProduct, checkProductsCount: number,
        image: string, reward: number, date: Date)
    {
        this.type = type;
        this.shopDivision = shopDivision;
        this.groceryProduct = groceryProduct;
        this.checkProductsCount = checkProductsCount;
        this.image = image;
        this.reward = reward;
        this.date = date;
    }


    static fromJson(json: any): PriceCollectorReward {
        const groceryProduct: GroceryProduct = (json.groceryProduct) ? GroceryProduct.fromJson(json.groceryProduct) : null;
        return new PriceCollectorReward(EnumUtil.toEnumValue(PriceCollectMethodType, json.type), ShopDivision.fromJson(json.shopDivision),
            groceryProduct, json.checkProductsCount, json.image, json.reward, new Date(json.date));
    }


    static fromJsonArray(jsonArray: any): Array<PriceCollectorReward> {
        const result: Array<PriceCollectorReward> = [];

        for (const record of jsonArray) {
            result.push(PriceCollectorReward.fromJson(record));
        }

        return result;
    }


    get title(): string {
        switch (this.type) {
            case PriceCollectMethodType.PHOTO_CHECK:
            case PriceCollectMethodType.SCAN_CHECK_QR:
                return `Чек из "${this.shopDivision.shop.name}" · ${this.shopDivision.address}`;

            case PriceCollectMethodType.PHOTO_PRICE_TAG:
            case PriceCollectMethodType.SCAN_BARECODE:
                return this.groceryProduct.name;
        }

        throw new Error('--- not recognized enum ---');
    }


    get meta(): string {
        switch (this.type) {
            case PriceCollectMethodType.PHOTO_CHECK:
            case PriceCollectMethodType.SCAN_CHECK_QR:
                return `${this.checkProductsCount} товаров распознано`;

            case PriceCollectMethodType.PHOTO_PRICE_TAG:
            case PriceCollectMethodType.SCAN_BARECODE:
                return this.shopDivision.shop.name;
        }

        throw new Error('--- not recognized enum for meta ---');
    }


    get imageUrl(): string {
        if (this.image) {
            return this.image;
        }

        switch (this.type) {
            case PriceCollectMethodType.PHOTO_CHECK:
                return '/assets/images/collector/history-check.svg';

            case PriceCollectMethodType.PHOTO_PRICE_TAG:
                return '/assets/images/collector/method-photo.svg';

            case PriceCollectMethodType.SCAN_BARECODE:
                return '/assets/images/collector/method-scan.svg';

            case PriceCollectMethodType.SCAN_CHECK_QR:
                return '/assets/images/collector/history-check.svg';
        }
    }
}
