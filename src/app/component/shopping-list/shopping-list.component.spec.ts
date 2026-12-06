import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ShoppingListComponent } from './shopping-list.component';
import { provideRouter } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { of } from 'rxjs';
import { ShoppingCartService } from '../../service/shopping.cart.service';
import { ErrorProcessorService } from '../../service/error.processor.service';
import { MatBottomSheet } from '@angular/material/bottom-sheet';

describe('ShoppingListComponent', () => {
    let component: ShoppingListComponent;
    let fixture: ComponentFixture<ShoppingListComponent>;

    beforeEach(async () => {
        const shoppingCartServiceMock = {
            getShoppingItems: () => of([]),
        };
        const errorProcessorMock = {
            processError: () => {},
        };
        const bottomSheetMock = {
            open: () => ({ afterDismissed: () => of(null) }),
        };

        await TestBed.configureTestingModule({
            declarations: [ShoppingListComponent],
            imports: [FormsModule],
            providers: [
                provideRouter([]),
                { provide: ShoppingCartService, useValue: shoppingCartServiceMock },
                { provide: ErrorProcessorService, useValue: errorProcessorMock },
                { provide: MatBottomSheet, useValue: bottomSheetMock },
            ],
        }).compileComponents();

        fixture = TestBed.createComponent(ShoppingListComponent);
        component = fixture.componentInstance;
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
