import { ChangeDetectionStrategy, ChangeDetectorRef, Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { ShopService } from '../../../../service/shop.service';
import { ErrorProcessorService } from '../../../../service/error.processor.service';
import { Shop } from '../../../../domain/shop';
import { ProductPriceCommand } from '../../../../command/product.price.command';
import { OcrProductResult } from '../../../../domain/ocr.product.result';


@Component({
    selector: 'app-upload-price-result-step',
    standalone: false,
    styleUrl: './upload-price-result-step.component.scss',
    templateUrl: './upload-price-result-step.component.html',
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class UploadPriceResultStepComponent implements OnInit {
    availableShops: Array<Shop> = null;
    selectedShop: Shop = null;

    @Input()
    result: OcrProductResult;

    @Input()
    reward: number = -1;

    @Output()
    submitted: EventEmitter<ProductPriceCommand> = new EventEmitter<ProductPriceCommand>();


    constructor(private shopService: ShopService, private errorProcessor: ErrorProcessorService, private cdRef: ChangeDetectorRef) {
    }


    ngOnInit(): void {
        this.shopService.getAvailableShops().subscribe({
            next: (shops: Array<Shop>) => {
                this.availableShops = shops;
                this.cdRef.markForCheck();
            }, error: (error: any) => {
                this.errorProcessor.processError(error);
                this.cdRef.markForCheck();
            }
        });
    }

    selectShop(shop: Shop): void {
        this.selectedShop = shop;
    }


    onSubmit(): void {
        // const command: ProductPriceCommand = new ProductPriceCommand(this.result.name, this.result.price, this.result.barcode);
        // this.submitted.emit(command);
    }
}
