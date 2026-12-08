import { AbstractFormBuilder } from './abstract.form.builder';
import { Form } from './form';


export class SearchGroceryProductForm extends AbstractFormBuilder {
    private constructor() {
        super();
    }


    public static create(query: string = null): Form {
        const controlsConfig = {
            query: [query]
        };

        return SearchGroceryProductForm.buildForm(controlsConfig);
    }
}
