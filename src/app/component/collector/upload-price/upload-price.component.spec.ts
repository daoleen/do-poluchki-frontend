import { ComponentFixture, TestBed } from '@angular/core/testing';
import { UploadPriceComponent } from './upload-price.component';
import { MatBottomSheetRef } from '@angular/material/bottom-sheet';
import { MAT_BOTTOM_SHEET_DATA } from '@angular/material/bottom-sheet';

describe('UploadPriceComponent', () => {
    let component: UploadPriceComponent;
    let fixture: ComponentFixture<UploadPriceComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [UploadPriceComponent],
            providers: [
                { provide: MatBottomSheetRef, useValue: { dismiss: () => {} } },
                { provide: MAT_BOTTOM_SHEET_DATA, useValue: {} },
            ],
        }).compileComponents();

        fixture = TestBed.createComponent(UploadPriceComponent);
        component = fixture.componentInstance;
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
