import { FormArray, FormGroup, ValidationErrors } from '@angular/forms';


export class Form extends FormGroup {
    public constructor(formGroup: FormGroup) {
        super(formGroup.controls, formGroup.validator, formGroup.asyncValidator);
    }


    /**
     * Осуществляет перевалидацию контролов с пометкой их контекста как грязный и троганный
     */
    public revalidate(): void {
        // @ts-ignore
        this._revalidateFormGroup(this);
    }


    /**
     * Возвращает true, если форма содержит хотя бы один невалидный контрол
     */
    public hasInvalidItems(): boolean {
        // @ts-ignore
        return this._hasInvalidItemsInFormGroup(this);
    }


    /**
     * Возвратает true, если указанный контрол содержит любую/указанную ошибку валидации (в зависимости от errorName)
     * @param controlName имя контрола (поля в форме) для проверки
     * @param errorName имя ошибки на которую следует проверить контрол. пример: required. Если не указано, то провеняет на любую из ошибок
     */
    public hasValidationError(controlName: string, errorName: string = null): boolean {
        const control = this.controls[controlName];
        return control.invalid && (control.dirty || control.touched) && (!errorName || control.hasError(errorName));
    }


    /**
     * Ручное добавление указанной ошибки на контрол
     * Полезно, когда нужно сделать кастомное добавление ошибки на контрол, не используя валидатор
     * @param controlName имя контрола
     * @param errorName имя ошибки. примеры: required, minlength - от валидаторов, или вообще любое придуманное
     */
    public addValidationError(controlName: string, errorName: string): void {
        const control = this.controls[controlName];
        const errors: ValidationErrors = control.errors || {};
        errors[errorName] = true;
        control.setErrors(errors, { emitEvent: true });
        control.markAsTouched({ onlySelf: true });
        control.markAsDirty({ onlySelf: true });
    }


    public removeValidationError(controlName: string, errorName: string): void {
        const control = this.controls[controlName];
        const errors: ValidationErrors = control.errors || {};
        errors[errorName] = false;
        control.setErrors(errors, { emitEvent: true });
        control.updateValueAndValidity();
        this.revalidate();
    }


    /**
     * Возвращает true если контрол содержит какое-либо значение
     * @param controlName
     */
    public hasValue(controlName: string): boolean {
        const value = this.controls[controlName]?.value;
        return value || (value === false);
    }


    /**
     * Устанавливает значение контрола и помечает ему грязный троганный контекст
     * @param controlName имя контрола
     * @param value значение контрола
     */
    public setFormValue(controlName: string, value: any): void {
        const control = this.controls[controlName];
        if (control) {
            control.setValue(value);
            control.markAsTouched({ onlySelf: true });
            control.markAsDirty({ onlySelf: true });
        }
    }


    /**
     * Очищает значение контрола и устанавливает ему грязный троганный контекст
     * @param controlName
     */
    public clearValue(controlName: string): void {
        const control = this.controls[controlName];
        control.setValue(null);
        control.markAsTouched({ onlySelf: true });
        control.markAsDirty({ onlySelf: true });
    }


    private _revalidateFormGroup(formGroup: FormGroup): void {
        Object.keys(formGroup.controls).forEach(field => {
            const control = formGroup.get(field);

            if (control.value instanceof FormGroup) {
                this._revalidateFormGroup(control.value);
            } else if (control.value instanceof FormArray) {
                control.value.controls.forEach(ctrl => {
                    this._revalidateFormGroup(ctrl as FormGroup);
                });
                this._markControlAsTouchedAndDirty(control);
            } else {
                this._markControlAsTouchedAndDirty(control);
            }
        });
    }


    private _markControlAsTouchedAndDirty(control: any): void {
        if (control?.value instanceof FormArray) {
            control.value.markAsTouched({ onlySelf: true });
            control.value.markAsDirty({ onlySelf: true });
        } else {
            control.markAsTouched({ onlySelf: true });
            control.markAsDirty({ onlySelf: true });
        }
    }


    private _hasInvalidItemsInFormGroup(formGroup: FormGroup): boolean {
        const keys = Object.keys(formGroup.controls);

        for (const field of keys) {
            const control = formGroup.get(field);

            if (control.value instanceof FormGroup) {
                const res: boolean = this._hasInvalidItemsInFormGroup(control.value);
                if (res) {
                    return true;
                }
            }

            if (control.value instanceof FormArray) {
                for (const ctrl of control.value.controls) {
                    const res: boolean = this._hasInvalidItemsInFormGroup(ctrl as FormGroup);
                    if (res) {
                        return true;
                    }
                }
            }

            if (!control.valid) {
                return true;
            }
        }

        return false;
    }
}
