import { GroceryProductCategory } from '../domain/grocery.product.category';


export class ShoppingItemCommand {
    name: string;
    count: number;
    category: GroceryProductCategory;


    constructor(name: string, count: number, category: GroceryProductCategory) {
        this.name = name;
        this.count = count;
        this.category = category;
    }
}
