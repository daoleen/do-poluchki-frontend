import { FormArray, FormBuilder, FormGroup } from '@angular/forms';
import { Form } from './form';
import { ServiceLocator } from '../service/service.locator.service';


export abstract class AbstractFormBuilder {
    protected static buildForm(controlsConfig: any): Form {
        const formBuilder = ServiceLocator.injector.get(FormBuilder);
        return new Form(formBuilder.group(controlsConfig));
    }

    protected static buildFormArray(fields: Array<FormGroup>): FormArray {
        const formBuilder = ServiceLocator.injector.get(FormBuilder);
        return formBuilder.array(fields);
    }
}
