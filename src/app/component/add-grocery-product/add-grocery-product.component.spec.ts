import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AddGroceryProductComponent } from './add-grocery-product.component';
import { GroceryProductService } from '../../service/grocery.product.service';
import { ShopService } from '../../service/shop.service';
import { ShoppingCartService } from '../../service/shopping.cart.service';
import { ErrorProcessorService } from '../../service/error.processor.service';
import { of } from 'rxjs';
import { PricePipe } from '../../pipe/price.pipe';
import { ProductUnitPipe } from '../../pipe/product.unit.pipe';
import { FormsModule, ReactiveFormsModule, FormBuilder } from '@angular/forms';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { ServiceLocator } from '../../service/service.locator.service';
import { Injector } from '@angular/core';

describe('AddGroceryProductComponent', () => {
    let component: AddGroceryProductComponent;
    let fixture: ComponentFixture<AddGroceryProductComponent>;

    beforeEach(async () => {
        const groceryProductServiceMock = {
            searchProducts: () => of([]),
            getProductFullDetails: () => of(null),
            getAlternativeProducts: () => of([])
        };
        const shopServiceMock = {
            getShops: () => of([])
        };
        const shoppingCartServiceMock = {
            addItem: () => of(null)
        };
        const errorProcessorMock = {
            processError: () => {}
        };

        await TestBed.configureTestingModule({
            declarations: [
                AddGroceryProductComponent,
                PricePipe,
                ProductUnitPipe
            ],
            imports: [
                FormsModule,
                ReactiveFormsModule
            ],
            providers: [
                provideHttpClient(),
                provideHttpClientTesting(),
                FormBuilder,
                { provide: GroceryProductService, useValue: groceryProductServiceMock },
                { provide: ShopService, useValue: shopServiceMock },
                { provide: ShoppingCartService, useValue: shoppingCartServiceMock },
                { provide: ErrorProcessorService, useValue: errorProcessorMock }
            ]
        }).compileComponents();

        ServiceLocator.injector = TestBed.inject(Injector);

        fixture = TestBed.createComponent(AddGroceryProductComponent);
        component = fixture.componentInstance;
        await fixture.whenStable();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
