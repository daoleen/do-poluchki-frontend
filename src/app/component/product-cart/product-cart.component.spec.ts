import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProductCartComponent } from './product-cart.component';
import { ShoppingCartService } from '../../service/shopping.cart.service';
import { ErrorProcessorService } from '../../service/error.processor.service';
import { of } from 'rxjs';
import { ShoppingCart } from '../../domain/shopping.cart';
import { PricePipe } from '../../pipe/price.pipe';
import { ProductUnitPipe } from '../../pipe/product.unit.pipe';
import { RelativeDatePipe } from '../../pipe/relative.date.pipe';
import { MonthPipe } from '../../pipe/month.pipe';
import { FormsModule } from '@angular/forms';

describe('ProductCartComponent', () => {
    let component: ProductCartComponent;
    let fixture: ComponentFixture<ProductCartComponent>;

    beforeEach(async () => {
        const shoppingCartServiceMock = {
            getShoppingCart: () => of(new ShoppingCart([], new Date())),
            getProductPricesInShops: () => of([])
        };
        const errorProcessorMock = {
            processError: () => {}
        };

        await TestBed.configureTestingModule({
            declarations: [
                ProductCartComponent,
                PricePipe,
                ProductUnitPipe,
                RelativeDatePipe,
                MonthPipe
            ],
            imports: [
                FormsModule
            ],
            providers: [
                { provide: ShoppingCartService, useValue: shoppingCartServiceMock },
                { provide: ErrorProcessorService, useValue: errorProcessorMock }
            ]
        }).compileComponents();

        fixture = TestBed.createComponent(ProductCartComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
        await fixture.whenStable();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
