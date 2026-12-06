import { AbstractShoppingItem } from './abstract.shopping.item';
import { GroceryShopProduct } from './grocery.shop.product';
import { GroceryProductCategory } from './grocery.product.category';
import { formatNumber } from '@angular/common';
import { count } from 'rxjs';


/**
 * Реальный товар из базы
 */
export class GroceryProductShoppingItem extends AbstractShoppingItem {
    product: GroceryShopProduct;


    constructor(active: boolean, count: number, createdDate: Date, product: GroceryShopProduct) {
        super(active, count, createdDate);
        this.product = product;
    }


    override get hint(): string {
        return `${this.product.shopDivision.shop.name} · ${formatNumber(this.product.price, 'en_US', '1.2-2')} ${this.product.currency}`;  // Евроопт · 2,89 BYN
    }


    override get imageUrl(): string {
        return this.product.product.photoLink;
    }


    override get name(): string {
        return this.product.product.name;
    }


    override get category(): GroceryProductCategory {
        return this.product.product.category;
    }
}
