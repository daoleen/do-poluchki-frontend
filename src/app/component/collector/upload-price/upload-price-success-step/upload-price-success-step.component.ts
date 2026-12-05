import { ChangeDetectionStrategy, ChangeDetectorRef, Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { RewardService } from '../../../../service/reward.service';
import { ErrorProcessorService } from '../../../../service/error.processor.service';
import { UserRewardLevel } from '../../../../domain/user.reward.level';


@Component({
    selector: 'app-upload-price-success-step',
    standalone: false,
    styleUrl: './upload-price-success-step.component.scss',
    templateUrl: './upload-price-success-step.component.html',
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class UploadPriceSuccessStepComponent implements OnInit {
    rewardLevel: UserRewardLevel = null;


    @Input()
    reward: number = -1;

    @Output()
    finished: EventEmitter<void> = new EventEmitter<void>();


    constructor(private rewardService: RewardService, private errorProcessor: ErrorProcessorService, private cdRef: ChangeDetectorRef) {
    }


    ngOnInit(): void {
        this.rewardService.getUserLevel().subscribe({
            next: (level: UserRewardLevel) => {
                this.rewardLevel = level;
                this.cdRef.markForCheck();
            }, error: (error: any) => {
                this.errorProcessor.processError(error);
                this.cdRef.markForCheck();
            }
        });
    }
}
