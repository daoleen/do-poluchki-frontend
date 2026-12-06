import { ChangeDetectionStrategy, ChangeDetectorRef, Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { OcrRecognitionMode } from '../../../../enums/ocr.recognition.mode';
import { Shop } from '../../../../domain/shop';
import { ShopService } from '../../../../service/shop.service';
import { ErrorProcessorService } from '../../../../service/error.processor.service';
import { OcrProductResult } from '../../../../domain/ocr.product.result';
import { ShopDivision } from '../../../../domain/shop.division';
import { ProductPriceCommand } from '../../../../command/product.price.command';


@Component({
    selector: 'app-ocr-recognition-result',
    templateUrl: './ocr-recognition-result.component.html',
    styleUrl: './ocr-recognition-result.component.scss',
    standalone: false,
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OcrRecognitionResultComponent implements OnInit {
    protected readonly OcrRecognitionMode = OcrRecognitionMode;
    protected readonly OcrProductResult = OcrProductResult;
    readonly shopColors: string[] = [
        '#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A', '#98D8C8',
        '#F7DC6F', '#BB8FCE', '#82E0AA', '#F1948A', '#85C1E9',
        '#F8C471', '#73C6B6', '#D7BDE2', '#A3E4D7', '#FAD7A0',
        '#EDBB99', '#AED6F1', '#A9DFBF', '#F5B7B1', '#D2B4DE',
        '#76D7C4', '#F9E79F', '#85929E', '#5DADE2', '#58D68D',
        '#EB984E', '#AF7AC5', '#5499C7', '#48C9B0', '#F4D03F'
    ];
    shops: Array<Shop> = null;

    // Switcher options TODO: только для теста
    switcherOptions = [
        { value: OcrRecognitionMode.SUCCESS, label: 'Успешно', icon: 'spark' },
        { value: OcrRecognitionMode.PARTIAL, label: 'Частично', icon: 'alert' },
        { value: OcrRecognitionMode.MANUAL, label: 'Вручную', icon: 'pencil' }
    ];


    @Input()
    ocrProductResult: OcrProductResult;


    @Output()
    submitted: EventEmitter<ProductPriceCommand|null> = new EventEmitter<ProductPriceCommand|null>();


    constructor(private shopService: ShopService, private errorProcessor: ErrorProcessorService, private cdRef: ChangeDetectorRef) {
    }


    ngOnInit(): void {
        this.shopService.getAvailableShops().subscribe({
            next: (shops: Array<Shop>) => {
                this.shops = shops;
                this.cdRef.markForCheck();
            }, error: (error: any) => {
                this.errorProcessor.processError(error);
                this.cdRef.markForCheck();
            }
        });
    }


    // Switch mode // TODO: только для теста
    setMode(mode: OcrRecognitionMode): void {
        switch (mode) {
            case OcrRecognitionMode.SUCCESS:
                this.ocrProductResult.totalConfidence = 98;
                break;

            case OcrRecognitionMode.PARTIAL:
                this.ocrProductResult.totalConfidence = 55;
                break;

            case OcrRecognitionMode.MANUAL:
                this.ocrProductResult.totalConfidence = 2;
                break;
        }

        // Reset selected shop for manual mode
        if (mode === OcrRecognitionMode.MANUAL) {
            this.ocrProductResult.shopDivision = null;
        } else if (mode === OcrRecognitionMode.SUCCESS) {
            this.ocrProductResult.shopDivision = ShopService.AVAILABLE_SHOP_DIVISIONS[0];
        }
        // Mock-данные по состояниям, как в макете
        if (mode === OcrRecognitionMode.SUCCESS) {
            this.ocrProductResult.barcode = 4810547012345;
            this.ocrProductResult.name = 'Молоко 3,2% 1л';
            this.ocrProductResult.regularPrice = 3.29;
            this.ocrProductResult.discountPrice = 2.89;
        } else if (mode === OcrRecognitionMode.PARTIAL) {
            this.ocrProductResult.barcode = 4810547012345;
            this.ocrProductResult.name = 'Молоко 3,2% 1л';
            this.ocrProductResult.regularPrice = 3.29;
            this.ocrProductResult.discountPrice = null;
        } else {
            this.ocrProductResult.barcode = null;
            this.ocrProductResult.name = null;
            this.ocrProductResult.regularPrice = null;
            this.ocrProductResult.discountPrice = null;
        }
    }


    // Calculate discount percentage
    calculateDiscount(): number {
        const discount = this.ocrProductResult.discountPrice;
        const regular = this.ocrProductResult.regularPrice;

        if (!discount || !regular || regular <= 0) {
            return 0;
        }

        return Math.round((1 - discount / regular) * 100);
    }


    // Validate and confirm
    validateAndConfirm(): void {
        // Validation
        const discount = this.ocrProductResult.discountPrice;
        const regular = this.ocrProductResult.regularPrice;

        // If we have both prices and discount is greater than regular price, we have an error
        if (discount && regular && discount > regular) {
            // In a real implementation we would show validation error
            return;
        }

        // If no prices are entered, we have an error
        if (!regular) {
            // In a real implementation we would show validation error
            return;
        }

        const command: ProductPriceCommand = new ProductPriceCommand(this.ocrProductResult.name, this.ocrProductResult.barcode,
            this.ocrProductResult.regularPrice, this.ocrProductResult.discountPrice, this.ocrProductResult.currency,
            this.ocrProductResult.shopDivision.shop.id, this.ocrProductResult.shopDivision.address);
        this.submitted.emit(command);
    }


    selectShop(shop: Shop): void {
        // TODO: тут надо на основе магазина по GPS искать ближайший
        this.ocrProductResult.shopDivision = null;
    }


    getConfidencePostfix(confidence: number): string {
        if (confidence >= OcrProductResult.HIGH_CONFIDENCE) {
            return 'hi';
        }

        if (confidence >= OcrProductResult.MIDDLE_CONFIDENCE) {
            return 'mid';
        }

        return 'lo';
    }


    goback(): void {
        this.submitted.emit(null);
    }


    close(): void {
        this.submitted.emit(undefined);
    }
}