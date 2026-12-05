import { ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { MatBottomSheet } from '@angular/material/bottom-sheet';
import { UserRewardLevel } from '../../../domain/user.reward.level';
import { RewardService } from '../../../service/reward.service';
import { ErrorProcessorService } from '../../../service/error.processor.service';
import { PriceCollectMethod } from '../../../domain/price.collect.method';
import { Pageable } from '../../../domain/pageable';
import { Direction } from '../../../enums/direction';
import { Slice } from '../../../domain/slice';
import { PriceCollectorReward } from '../../../domain/price.collector.reward';
import { UploadPriceComponent } from '../upload-price/upload-price.component';


@Component({
    selector: 'app-collector-hunter',
    standalone: false,
    styleUrl: './collector-hunter.component.scss',
    templateUrl: './collector-hunter.component.html',
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class CollectorHunterComponent implements OnInit {
    private static readonly HISTORY_REWARDS_PER_PAGE_COUNT: number = 5;
    userLevel: UserRewardLevel = null;
    collectMethods: Array<PriceCollectMethod> = [];

    isHistorySliceLoading: boolean = false;
    historyPageable: Pageable = new Pageable(0, CollectorHunterComponent.HISTORY_REWARDS_PER_PAGE_COUNT, 'date', Direction.DESC);
    historySlice: Slice<PriceCollectorReward> = null;


    constructor(private rewardService: RewardService, private errorProcessor: ErrorProcessorService, private cdRef: ChangeDetectorRef,
        private bottomSheet: MatBottomSheet)
    {
    }


    ngOnInit(): void {
        this.rewardService.getUserLevel().subscribe({
            next: (level: UserRewardLevel) => {
                this.userLevel = level;
                this.cdRef.markForCheck();
            }, error: (error: any) => {
                this.errorProcessor.processError(error);
                this.cdRef.markForCheck();
            }
        });

        this.rewardService.getMethods().subscribe({
            next: (methods: Array<PriceCollectMethod>) => {
                this.collectMethods = methods;
                this.cdRef.markForCheck();
            }, error: (error: any) => {
                this.errorProcessor.processError(error);
                this.cdRef.markForCheck();
            }
        });

        this.loadHistoryRewards(this.historyPageable);
    }


    loadNextHistorySlice(): void {
        // console.log('loading next page...');

        if (this.isHistorySliceLoading) {
            return; // уже идет подгрузка
        }

        const pageable: Pageable = new Pageable(this.historyPageable.page + 1, this.historyPageable.size, this.historyPageable.sort, this.historyPageable.direction);
        this.loadHistoryRewards(pageable);
    }


    uploadPrice(method: PriceCollectMethod): void {
        this.bottomSheet.open(UploadPriceComponent, {
            data: { method },
            panelClass: 'upload-price-sheet'
        });
    }


    private loadHistoryRewards(pageable: Pageable): void {
        if (this.isHistorySliceLoading) {
            return; // уже идет подгрузка
        }

        this.isHistorySliceLoading = true;
        this.rewardService.getRecentRewards(pageable).subscribe({
            next: (slice: Slice<PriceCollectorReward>) => {
                if (!this.historySlice) {
                    this.historySlice = new Slice(slice.content, slice.sliceSize, slice.sliceNumber, slice.hasNext(), slice.sort);
                } else {
                    this.historySlice.content.push(...slice.content);
                    this.historySlice.sliceNumber = slice.sliceNumber;
                    this.historySlice.sliceSize = slice.sliceSize;
                    this.historySlice.sort = slice.sort;
                    this.historySlice._hasNext = slice.hasNext();
                }

                this.historyPageable = pageable;
                this.isHistorySliceLoading = false;
                this.cdRef.markForCheck();
            }, error: (error: any) => {
                this.errorProcessor.processError(error);
                this.isHistorySliceLoading = false;
                this.cdRef.markForCheck();
            }
        });
    }
}