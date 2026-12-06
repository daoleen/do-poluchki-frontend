import { NgModule } from '@angular/core';
import { CommonModule, NgOptimizedImage } from '@angular/common';
import { MatBottomSheetModule } from '@angular/material/bottom-sheet';
import { FormsModule } from '@angular/forms';

import { CollectorRoutingModule } from './collector-routing-module';
import { CollectorHunterComponent } from './collector-hunter/collector-hunter.component';
import { AppModule } from '../../app-module';
import { MatProgressSpinner } from '@angular/material/progress-spinner';
import { UploadPriceComponent } from './upload-price/upload-price.component';
import { UploadPriceUploadStepComponent } from './upload-price/upload-price-upload-step/upload-price-upload-step.component';
import { UploadPriceProcessingStepComponent } from './upload-price/upload-price-processing-step/upload-price-processing-step.component';
import { UploadPriceResultStepComponent } from './upload-price/upload-price-result-step/upload-price-result-step.component';
import { UploadPriceSuccessStepComponent } from './upload-price/upload-price-success-step/upload-price-success-step.component';
import { OcrRecognitionResultComponent } from './upload-price/ocr-recognition-result/ocr-recognition-result.component';
import { MatTooltip } from '@angular/material/tooltip';

@NgModule({
    declarations: [
        CollectorHunterComponent,
        UploadPriceComponent,
        UploadPriceUploadStepComponent,
        UploadPriceProcessingStepComponent,
        UploadPriceResultStepComponent,
        UploadPriceSuccessStepComponent,
        OcrRecognitionResultComponent,
    ],
    imports: [
        CommonModule,
        CollectorRoutingModule,
        AppModule,
        MatProgressSpinner,
        MatBottomSheetModule,
        FormsModule,
        NgOptimizedImage,
        MatTooltip,
    ],
})
export class CollectorModule {}
