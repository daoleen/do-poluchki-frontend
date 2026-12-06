import { ChangeDetectionStrategy, Component, Inject, OnDestroy } from '@angular/core';
import { MAT_BOTTOM_SHEET_DATA, MatBottomSheetRef } from '@angular/material/bottom-sheet';
import { PriceCollectMethod } from '../../../domain/price.collect.method';
import { UploadPriceStep } from '../../../enums/upload.price.step';
import { OcrProductResult } from '../../../domain/ocr.product.result';
import { Currency } from '../../../enums/currency';
import { ShopService } from '../../../service/shop.service';
import { ProductPriceCommand } from '../../../command/product.price.command';

export interface UploadPriceSheetData {
    method: PriceCollectMethod;
}

@Component({
    selector: 'app-upload-price',
    standalone: false,
    styleUrl: './upload-price.component.scss',
    templateUrl: './upload-price.component.html',
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class UploadPriceComponent implements OnDestroy {
    protected readonly UploadPriceStep = UploadPriceStep;
    step: UploadPriceStep = UploadPriceStep.UPLOAD;
    method: PriceCollectMethod = null;
    file: File = null;
    fileUrl: string = null;

    // TODO: это лишь тестовые данные
    ocrProductResult: OcrProductResult = new OcrProductResult('Молоко Савушкин 3.2%', 4810134000152, 3.49,
        3.21, Currency.BYN, ShopService.AVAILABLE_SHOP_DIVISIONS[0], 98, 32, 78,
        28, 87, 97);


    constructor(private bottomSheetRef: MatBottomSheetRef<UploadPriceComponent>, @Inject(MAT_BOTTOM_SHEET_DATA) data: UploadPriceSheetData) {
        this.method = data?.method ?? null;
    }


    ngOnDestroy(): void {
        this.resetFile();
    }


    onFileSelected(file: File): void {
        this.resetFile();
        this.file = file;
        this.fileUrl = URL.createObjectURL(file);
        this.step = UploadPriceStep.PROCESSING;
    }


    onProcessingCompleted(): void {
        this.step = UploadPriceStep.RESULT;
    }


    onSubmitted(command: ProductPriceCommand|null): void {
        if (command === null) {
            this.step = UploadPriceStep.UPLOAD;
        } else if (!command) {
            this.close();
        } else {
            this.step = UploadPriceStep.SUCCESS;
        }
    }


    onFinished(): void {
        this.reset();
        this.bottomSheetRef.dismiss();
    }


    close(): void {
        this.reset();
        this.bottomSheetRef.dismiss();
    }


    reset(): void {
        this.step = UploadPriceStep.UPLOAD;
        this.resetFile();
    }


    private resetFile(): void {
        if (this.fileUrl) {
            URL.revokeObjectURL(this.fileUrl);
            this.fileUrl = null;
        }
        this.file = null;
    }
}
