import { AbstractShoppingItem } from './abstract.shopping.item';
import { GroceryProductCategory } from './grocery.product.category';
import { count } from 'rxjs';


/**
 * Виртуальный продукт - не связан с реальным товаром из базы
 * Хранится только у пользователя
 */
export class VirtualShoppingItem extends AbstractShoppingItem {
    name: string;
    category: GroceryProductCategory;


    constructor(active: boolean, count: number, createdDate: Date, name: string, category: GroceryProductCategory) {
        super(active, count, createdDate);
        this.name = name;
        this.category = category;
    }
}
