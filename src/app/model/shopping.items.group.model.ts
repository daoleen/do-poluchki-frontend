import { GroceryProductCategory } from '../domain/grocery.product.category';
import { AbstractShoppingItem } from '../domain/abstract.shopping.item';


export class ShoppingItemsGroupModel {
    category: GroceryProductCategory;
    items: Array<AbstractShoppingItem>;


    constructor(category: GroceryProductCategory, items: Array<AbstractShoppingItem>) {
        this.category = category;
        this.items = items;
    }
}
