import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AddGroceryProductComponent } from './add-grocery-product.component';

describe('AddGroceryProductComponent', () => {
    let component: AddGroceryProductComponent;
    let fixture: ComponentFixture<AddGroceryProductComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [AddGroceryProductComponent],
        }).compileComponents();

        fixture = TestBed.createComponent(AddGroceryProductComponent);
        component = fixture.componentInstance;
        await fixture.whenStable();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
