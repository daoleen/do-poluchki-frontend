import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AddShoppingItemSheetComponent } from './add-shopping-item-sheet.component';
import { MatBottomSheetRef } from '@angular/material/bottom-sheet';
import { MAT_BOTTOM_SHEET_DATA } from '@angular/material/bottom-sheet';
import { FormsModule } from '@angular/forms';

describe('AddShoppingItemSheetComponent', () => {
    let component: AddShoppingItemSheetComponent;
    let fixture: ComponentFixture<AddShoppingItemSheetComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [AddShoppingItemSheetComponent],
            imports: [FormsModule],
            providers: [
                { provide: MatBottomSheetRef, useValue: { dismiss: () => {} } },
                { provide: MAT_BOTTOM_SHEET_DATA, useValue: { categories: [] } },
            ],
        }).compileComponents();

        fixture = TestBed.createComponent(AddShoppingItemSheetComponent);
        component = fixture.componentInstance;
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
