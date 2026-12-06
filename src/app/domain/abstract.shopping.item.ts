import { GroceryProductCategory } from './grocery.product.category';


export abstract class AbstractShoppingItem {
    active: boolean;
    count: number;
    createdDate: Date;


    protected constructor(active: boolean, count: number, createdDate: Date) {
        this.active = active;
        this.count = count;
        this.createdDate = createdDate;
    }


    get hint(): string {
        return null;
    }


    get imageUrl(): string {
        return '/assets/product-placeholder.svg';
    }


    abstract get name(): string;
    abstract get category(): GroceryProductCategory;
}
