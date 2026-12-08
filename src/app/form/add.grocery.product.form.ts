import { AbstractFormBuilder } from './abstract.form.builder';
import { Validators } from '@angular/forms';
import { Form } from './form';


export class AddGroceryProductForm extends AbstractFormBuilder {
    public static readonly MIN_QUANTITY: number = 1;
    public static readonly MAX_QUANTITY: number = 1000;

    private static countValidators = Validators.compose([Validators.required,
        Validators.min(AddGroceryProductForm.MIN_QUANTITY), Validators.max(AddGroceryProductForm.MAX_QUANTITY)]);


    private constructor() {
        super();
    }


    public static create(count: number = 1): Form {
        const controlsConfig = {
            count: [count, AddGroceryProductForm.countValidators]
        };

        return AddGroceryProductForm.buildForm(controlsConfig);
    }
}
