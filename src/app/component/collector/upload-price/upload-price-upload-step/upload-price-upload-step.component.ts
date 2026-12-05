import { ChangeDetectionStrategy, Component, ElementRef, EventEmitter, Output, ViewChild } from '@angular/core';


@Component({
    selector: 'app-upload-price-upload-step',
    standalone: false,
    styleUrl: './upload-price-upload-step.component.scss',
    templateUrl: './upload-price-upload-step.component.html',
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class UploadPriceUploadStepComponent {
    isDragOver: boolean = false;

    @Output()
    fileSelected: EventEmitter<File> = new EventEmitter<File>();

    @ViewChild('fileInput')
    fileInput: ElementRef<HTMLInputElement>;

    @ViewChild('cameraInput')
    cameraInput: ElementRef<HTMLInputElement>;


    onDragOver(event: DragEvent): void {
        event.preventDefault();
        this.isDragOver = true;
    }


    onDragLeave(event: DragEvent): void {
        event.preventDefault();
        this.isDragOver = false;
    }


    onDrop(event: DragEvent): void {
        event.preventDefault();
        this.isDragOver = false;
        const file: File = event.dataTransfer?.files?.[0];

        if (file) {
            this.emitFileIfImage(file);
        }
    }


    onFileInput(event: Event): void {
        const input = event.target as HTMLInputElement;
        const file: File = input.files?.[0];

        if (file) {
            this.emitFileIfImage(file);
        }

        input.value = '';
    }


    openGallery(): void {
        this.fileInput?.nativeElement.click();
    }


    openCamera(): void {
        this.cameraInput?.nativeElement.click();
    }


    private emitFileIfImage(file: File): void {
        if (file.type.startsWith('image/')) {
            this.fileSelected.emit(file);
        }
    }
}
