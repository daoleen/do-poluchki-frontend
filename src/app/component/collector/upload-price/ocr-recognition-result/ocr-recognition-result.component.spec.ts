import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { OcrRecognitionResultComponent } from './ocr-recognition-result.component';
import { ShopService } from '../../../../service/shop.service';
import { ErrorProcessorService } from '../../../../service/error.processor.service';
import { of } from 'rxjs';
import { OcrRecognitionMode } from '../../../../enums/ocr.recognition.mode';
import { OcrProductResult } from '../../../../domain/ocr.product.result';
import { Currency } from '../../../../enums/currency';

describe('OcrRecognitionResultComponent', () => {
    let component: OcrRecognitionResultComponent;
    let fixture: ComponentFixture<OcrRecognitionResultComponent>;
    let shopServiceSpy: any;

    beforeEach(async () => {
        shopServiceSpy = {
            getAvailableShops: () => of([])
        };

        await TestBed.configureTestingModule({
            declarations: [OcrRecognitionResultComponent],
            imports: [FormsModule],
            providers: [
                { provide: ShopService, useValue: shopServiceSpy },
                { provide: ErrorProcessorService, useValue: { processError: () => {} } }
            ]
        }).compileComponents();

        fixture = TestBed.createComponent(OcrRecognitionResultComponent);
        component = fixture.componentInstance;
        component.ocrProductResult = new OcrProductResult(
            'Milk', 123456, 3.29, 2.89, Currency.BYN, null, 95, 100, 98, 90, 95, 96
        );
        fixture.detectChanges();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });

    it('should default to success mode with mock data', () => {
        expect(component.ocrProductResult.ocrRecognitionMode).toBe(OcrRecognitionMode.SUCCESS);
        expect(component.ocrProductResult.regularPrice).toBe(3.29);
        expect(component.ocrProductResult.discountPrice).toBe(2.89);
    });

    it('should calculate discount percent', () => {
        expect(component.calculateDiscount()).toBe(12);
    });

    it('should reset data when switching to manual mode', () => {
        component.setMode(OcrRecognitionMode.MANUAL);
        expect(component.ocrProductResult.ocrRecognitionMode).toBe(OcrRecognitionMode.MANUAL);
        expect(component.ocrProductResult.shopDivision).toBeNull();
        expect(component.ocrProductResult.regularPrice).toBeNull();
    });
});
