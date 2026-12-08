import { GroceryProduct } from './grocery.product';
import { GroceryShopProduct } from './grocery.shop.product';
import { GroceryProductShopDivisionPrice } from './grocery.product.shop.division.price';
import { PriceTrend } from '../enums/price.trend';


/**
 * Детальная информация о продукте для экрана добавления в корзину
 */
export class GroceryProductFullDetails {
    product: GroceryProduct;
    shopPrices: Array<GroceryProductShopDivisionPrice>;
    minPriceHistory: Array<number>;
    alternatives: Array<GroceryShopProduct>;


    constructor(product: GroceryProduct, shopPrices: Array<GroceryProductShopDivisionPrice>, minPriceHistory: Array<number>,
        alternatives: Array<GroceryShopProduct>)
    {
        this.product = product;
        this.shopPrices = shopPrices
            .sort((a1: GroceryProductShopDivisionPrice, a2: GroceryProductShopDivisionPrice) => a1.price - a2.price);
        this.minPriceHistory = minPriceHistory;
        this.alternatives = alternatives;
    }


    static fromJson(json: any): GroceryProductFullDetails {
        const product: GroceryProduct = GroceryProduct.fromJson(json.product);
        const shopPrices: Array<GroceryProductShopDivisionPrice> = (json.shopPrices) ? GroceryProductShopDivisionPrice.fromJsonArray(json.shopPrices) : [];
        const alternatives: Array<GroceryShopProduct> = (json.alternatives) ? GroceryShopProduct.fromJsonArray(json.alternatives) : [];
        return new GroceryProductFullDetails(product, shopPrices, json.minPriceHistory, alternatives);
    }


    get minPrice(): number {
        return Math.min(...this.minPriceHistory);
    }


    get maxMinPrice(): number {
        return Math.max(...this.minPriceHistory);
    }


    /**
     * Лучшее (минимальное) предложение среди магазинов
     */
    get bestPrice(): GroceryProductShopDivisionPrice {
        return this.shopPrices.length > 0 ? this.shopPrices[0] : null;
    }


    get priceTrend(): PriceTrend {
        if (this.shopPrices.length < 5) {
            return PriceTrend.FLET;
        }

        // TODO: тут на основе последних цен рассчитывать тренд, возможно на основе MA (ИИ пусть напишет)
        return (Math.random() > 0.5) ? PriceTrend.UP : PriceTrend.DOWN;
    }
}
