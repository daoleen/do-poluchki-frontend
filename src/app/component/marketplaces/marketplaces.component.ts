import { ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { MarketplaceType } from '../../enums/marketplace.type';
import { MarketService } from '../../service/market.service';
import { ErrorProcessorService } from '../../service/error.processor.service';
import { EnumUtil } from '../../util/enum.util';
import { ConnectedMarketplaceInfo } from '../../domain/connected.marketplace.info';
import { Pageable } from '../../domain/pageable';
import { Slice } from '../../domain/slice';
import { MarketplaceProduct } from '../../domain/marketplace.product';
import { Direction } from '../../enums/direction';
import { MarketplaceProductModel } from '../../model/MarketplaceProductModel';


@Component({
    selector: 'app-marketplaces',
    standalone: false,
    styleUrl: './marketplaces.component.scss',
    templateUrl: './marketplaces.component.html',
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class MarketplacesComponent implements OnInit {
    private static readonly PRODUCTS_PER_PAGE_COUNT: number = 5;
    protected readonly MarketplaceType = MarketplaceType;
    isProductsSliceLoading: boolean = false;
    connectedMarketplaces: Array<ConnectedMarketplaceInfo> = null;
    notConnectedMarketplaceTypes: Array<MarketplaceType> = [];
    selectedMarketplaceType: MarketplaceType = null;

    pageable: Pageable = new Pageable(0, MarketplacesComponent.PRODUCTS_PER_PAGE_COUNT, 'createdDate', Direction.DESC);
    productsSlice: Slice<MarketplaceProductModel> = null;


    constructor(private marketService: MarketService, private errorProcessor: ErrorProcessorService, private cdRef: ChangeDetectorRef) {
    }


    ngOnInit(): void {
        this.loadConnectedMarketplaces();
    }


    trackByProductId(index: number, product: MarketplaceProductModel): number|string {
        return product.id;
    }


    loadNextProductsSlice(): void {
        // console.log('loading next page...');

        if (this.isProductsSliceLoading) {
            return; // уже идет подгрузка
        }

        const pageable: Pageable = new Pageable(this.pageable.page + 1, this.pageable.size, this.pageable.sort, this.pageable.direction);
        this.loadMarketplaceProducts(pageable);
    }


    private loadConnectedMarketplaces(): void {
        this.marketService.getConnectedMarketplaces().subscribe({
            next: (types: Array<ConnectedMarketplaceInfo>) => {
                this.connectedMarketplaces = types;
                this.notConnectedMarketplaceTypes = this.getNotConnectedMarketplaces();
                const pageable = new Pageable(0, MarketplacesComponent.PRODUCTS_PER_PAGE_COUNT, 'createdDate', Direction.DESC);
                this.loadMarketplaceProducts(pageable);

                this.cdRef.markForCheck();
            }, error: (error: any) => {
                this.errorProcessor.processError(error);
                this.cdRef.markForCheck();
            }
        });
    }


    private loadMarketplaceProducts(pageable: Pageable): void {
        if (this.isProductsSliceLoading) {
            return; // уже идет подгрузка
        }

        this.isProductsSliceLoading = true;
        this.marketService.getMarketplaceProducts(this.selectedMarketplaceType, pageable).subscribe({
            next: (slice: Slice<MarketplaceProduct>) => {
                const newProducts: Array<MarketplaceProductModel> = slice.content.map((p: MarketplaceProduct) => new MarketplaceProductModel(p));

                if (!this.productsSlice) {
                    this.productsSlice = new Slice(newProducts, slice.sliceSize, slice.sliceNumber, slice.hasNext(), slice.sort);
                } else {
                    this.productsSlice.content.push(...newProducts);
                    this.productsSlice.sliceNumber = slice.sliceNumber;
                    this.productsSlice.sliceSize = slice.sliceSize;
                    this.productsSlice.sort = slice.sort;
                    this.productsSlice._hasNext = slice.hasNext();
                }

                this.pageable = pageable;
                this.isProductsSliceLoading = false;
                this.cdRef.markForCheck();
            },
            error: (error: any) => {
                this.errorProcessor.processError(error);
                this.isProductsSliceLoading = false;
                this.cdRef.markForCheck();
            }
        });
    }


    get hasConnectedMarketplaces(): boolean {
        return this.connectedMarketplaces?.length > 0;
    }


    private getNotConnectedMarketplaces(): Array<MarketplaceType> {
        const availableTypes: Array<MarketplaceType> = EnumUtil.getEnumValues(MarketplaceType);

        if (!this.connectedMarketplaces) {
            return availableTypes;
        }

        const connectedSet: Set<MarketplaceType> = new Set<MarketplaceType>(this.connectedMarketplaces.map((info: ConnectedMarketplaceInfo) => info.type));
        return availableTypes.filter((item: MarketplaceType) => !connectedSet.has(item));
    }


    get totalMarketplacesTrackedItemsCount(): number {
        if (!this.connectedMarketplaces || this.connectedMarketplaces.length <= 0) {
            return 0;
        }

        return this.connectedMarketplaces
            .reduce((acc: number, mp: ConnectedMarketplaceInfo) => acc + mp.trackingItemsCount, 0);
    }

}
