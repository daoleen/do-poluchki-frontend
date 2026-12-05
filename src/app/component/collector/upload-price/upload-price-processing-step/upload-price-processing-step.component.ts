import { ChangeDetectionStrategy, ChangeDetectorRef, Component, EventEmitter, Input, OnDestroy, OnInit, Output } from '@angular/core';

interface ProcessingStep {
    text: string;
    status: 'pending' | 'active' | 'done';
}

@Component({
    selector: 'app-upload-price-processing-step',
    standalone: false,
    styleUrl: './upload-price-processing-step.component.scss',
    templateUrl: './upload-price-processing-step.component.html',
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class UploadPriceProcessingStepComponent implements OnInit, OnDestroy {
    static readonly STEP_DURATION_MS = 600;

    @Input() fileUrl: string = null;
    @Output() completed = new EventEmitter<void>();

    steps: Array<ProcessingStep> = [
        {text: 'Загружаем фото...', status: 'pending'},
        {text: 'Ищем ценник в кадре...', status: 'pending'},
        {text: 'Распознаём текст и цифры...', status: 'pending'},
        {text: 'Сверяем со штрихкодом...', status: 'pending'}
    ];

    private intervalId: any = null;

    constructor(private cdRef: ChangeDetectorRef) {
    }

    ngOnInit(): void {
        let index = 0;
        this.intervalId = setInterval(() => {
            if (index > 0) {
                this.steps[index - 1].status = 'done';
            }
            if (index < this.steps.length) {
                this.steps[index].status = 'active';
                index++;
            } else {
                clearInterval(this.intervalId);
                this.intervalId = null;
                setTimeout(() => {
                    this.completed.emit();
                    this.cdRef.markForCheck();
                }, 400);
            }
            this.cdRef.markForCheck();
        }, UploadPriceProcessingStepComponent.STEP_DURATION_MS);
    }

    ngOnDestroy(): void {
        this.clearInterval();
    }

    private clearInterval(): void {
        if (this.intervalId) {
            clearInterval(this.intervalId);
            this.intervalId = null;
        }
    }
}
