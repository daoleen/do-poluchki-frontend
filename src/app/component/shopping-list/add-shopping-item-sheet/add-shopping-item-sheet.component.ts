import { ChangeDetectionStrategy, Component, Inject } from '@angular/core';
import { MAT_BOTTOM_SHEET_DATA, MatBottomSheetRef } from '@angular/material/bottom-sheet';
import { GroceryProductCategory } from '../../../domain/grocery.product.category';
import { ShoppingItemCommand } from '../../../command/shopping.item.command';

export interface AddShoppingItemSheetData {
    categories: Array<GroceryProductCategory>;
}

@Component({
    selector: 'app-add-shopping-item-sheet',
    standalone: false,
    styleUrl: './add-shopping-item-sheet.component.scss',
    templateUrl: './add-shopping-item-sheet.component.html',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AddShoppingItemSheetComponent {
    categories: Array<GroceryProductCategory> = [];
    name: string = '';
    qty: number = 1;
    categoryId: number = null;


    constructor(private bottomSheetRef: MatBottomSheetRef<AddShoppingItemSheetComponent>,
        @Inject(MAT_BOTTOM_SHEET_DATA) data: Array<GroceryProductCategory>)
    {
        this.categories = (data?.length) ? data : [];

        if (this.categories.length > 0) {
            this.categoryId = this.categories[0].id;
        }
    }


    submit(): void {
        const name: string = this.name ? this.name.trim() : '';
        if (!name) {
            return;
        }

        const count: number = (this.qty && this.qty > 0) ? this.qty : 1;
        const category = this.categories.find((c: GroceryProductCategory) => c.id === Number(this.categoryId)) ?? null;

        this.bottomSheetRef.dismiss(new ShoppingItemCommand(name, count, category));
    }


    close(): void {
        this.bottomSheetRef.dismiss(null);
    }
}
