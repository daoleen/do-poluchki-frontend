import { ChangeDetectionStrategy, ChangeDetectorRef, Component, HostListener, OnDestroy, OnInit } from '@angular/core';
import { Location } from '@angular/common';
import { Subscription } from 'rxjs';
import { debounceTime, distinctUntilChanged } from 'rxjs/operators';
import { GroceryProductService } from '../../service/grocery.product.service';
import { ShoppingCartService } from '../../service/shopping.cart.service';
import { ErrorProcessorService } from '../../service/error.processor.service';
import { GroceryProduct } from '../../domain/grocery.product';
import { ColorUtil } from '../../util/color.util';
import { AddGroceryProductScreenState } from '../../enums/add.grocery.product.screen.state';
import { Form } from '../../form/form';
import { SearchGroceryProductForm } from '../../form/search.grocery.product.form';
import { AddGroceryProductForm } from '../../form/add.grocery.product.form';
import { SearchSuggestionModel, SearchSuggestionNamePartModel } from '../../model/search.suggestion.model';
import { GroceryProductFullDetails } from '../../domain/grocery.product.full.details';
import { PriceTrend } from '../../enums/price.trend';
import { GroceryProductShopDivisionPrice } from '../../domain/grocery.product.shop.division.price';
import { ShopDivision } from '../../domain/shop.division';


const SEARCH_DEBOUNCE_MS = 300;
const ADDED_STATE_MS = 1800;
const TOAST_VISIBLE_MS = 2200;


@Component({
    selector: 'app-add-grocery-product',
    standalone: false,
    styleUrl: './add-grocery-product.component.scss',
    templateUrl: './add-grocery-product.component.html',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AddGroceryProductComponent implements OnInit, OnDestroy {
    protected readonly AddGroceryProductScreenState = AddGroceryProductScreenState;
    protected readonly PriceTrend = PriceTrend;
    screenState: AddGroceryProductScreenState = AddGroceryProductScreenState.EMPTY;
    searchForm: Form;
    quantityForm: Form;

    suggestions: Array<SearchSuggestionModel> = [];
    suggestionsVisible: boolean = false;
    noResults: boolean = false;
    searching: boolean = false;

    details: GroceryProductFullDetails = null;
    expandedShopIndex: number | null = null;

    adding: boolean = false;
    added: boolean = false;

    toastText: string | null = null;
    toastVisible: boolean = false;

    private errorProductId: number | null = null;

    private addedTimer: ReturnType<typeof setTimeout> | null = null;
    private toastTimer: ReturnType<typeof setTimeout> | null = null;

    private searchSubscription: Subscription | null = null;


    constructor(private groceryProductService: GroceryProductService, private shoppingCartService: ShoppingCartService,
        private errorProcessor: ErrorProcessorService, private cdRef: ChangeDetectorRef, private location: Location)
    {
    }


    ngOnInit(): void {
        this.searchForm = SearchGroceryProductForm.create();
        this.quantityForm = AddGroceryProductForm.create(1);

        this.searchSubscription = this.searchForm.get('query').valueChanges
            .pipe(debounceTime(SEARCH_DEBOUNCE_MS), distinctUntilChanged())
            .subscribe((query: string) => this.onSearchQueryChanged(query));
    }


    ngOnDestroy(): void {
        if (this.searchSubscription !== null) {
            this.searchSubscription.unsubscribe();
        }
        if (this.addedTimer !== null) {
            clearTimeout(this.addedTimer);
        }
        if (this.toastTimer !== null) {
            clearTimeout(this.toastTimer);
        }
    }


    @HostListener('document:click', ['$event'])
    onDocumentClick(event: MouseEvent): void {
        const target: Element = event.target as Element;
        if (!target.closest('.add-grocery-product__search-wrap')) {
            this.suggestionsVisible = false;
            this.cdRef.markForCheck();
        }
    }


    onSearchInput(): void {
        // открываем саджесты при вводе
        this.suggestionsVisible = true;
        this.cdRef.markForCheck();
    }


    onSearchQueryChanged(query: string): void {
        const normalizedQuery: string = (query || '').trim();

        if (!normalizedQuery) {
            this.suggestions = [];
            this.noResults = false;
            this.searching = false;
            this.suggestionsVisible = false;
            this.cdRef.markForCheck();
            return;
        }

        this.searching = true;
        this.suggestionsVisible = true;
        this.cdRef.markForCheck();

        this.groceryProductService.searchGroceryProducts(normalizedQuery).subscribe({
            next: (products: Array<GroceryProduct>) => {
                this.suggestions = products.map((product: GroceryProduct) => ({
                    product,
                    nameParts: this.buildNameParts(product.name, normalizedQuery),
                }));
                this.noResults = products.length === 0;
                this.searching = false;
                this.cdRef.markForCheck();
            },
            error: (error: any) => {
                this.errorProcessor.processError(error);
                this.searching = false;
                this.cdRef.markForCheck();
            },
        });
    }


    selectSuggestion(suggestion: SearchSuggestionModel): void {
        this.searchForm.get('query').setValue(suggestion.product.name, { emitEvent: false });
        this.suggestions = [];
        this.noResults = false;
        this.searching = false;
        this.suggestionsVisible = false;

        this.loadProductDetails(suggestion.product.id);
    }


    goBack(): void {
        this.location.back();
    }


    onScanClick(): void {
        this.showToast('☃ Камера скоро будет тут!');
    }


    toggleStore(index: number): void {
        this.expandedShopIndex = this.expandedShopIndex === index ? null : index;
        this.cdRef.markForCheck();
    }


    changeQty(delta: number): void {
        const current: number = this.qtyValue;
        const next: number = Math.min(AddGroceryProductForm.MAX_QUANTITY, Math.max(AddGroceryProductForm.MIN_QUANTITY, current + delta));

        this.quantityForm.setFormValue('count', next);
        this.cdRef.markForCheck();
    }


    storeColor(shopIndex: number): string {
        return ColorUtil.SHOP_COLORS[shopIndex] || '#FF7A3D';
    }


    addToCart(): void {
        if (this.adding || this.added || !this.details || !this.details.bestPrice) {
            return;
        }

        this.adding = true;
        this.cdRef.markForCheck();

        this.shoppingCartService.addGroceryProductToCart(this.details.bestPrice.productId, this.details.bestPrice.shopDivision.id, this.qtyValue).subscribe({
            next: () => {
                this.adding = false;
                this.added = true;
                this.showToast('✓ Добавлено!');
                this.cdRef.markForCheck();

                this.addedTimer = setTimeout(() => {
                    this.added = false;
                    this.cdRef.markForCheck();
                }, ADDED_STATE_MS);
            },
            error: (error: any) => {
                this.adding = false;
                this.showToast('Не получилось добавить, попробуйте ещё раз');
                this.cdRef.markForCheck();
            },
        });
    }


    retryLoad(): void {
        if (this.errorProductId !== null) {
            this.loadProductDetails(this.errorProductId);
        }
    }


    getNearestShopDivisionsPrices(shopId: number): Array<GroceryProductShopDivisionPrice> {
        // TODO: тут пока выводит все цены дивизий магазина, а нужно только ТОП-5 ближайших по текущему расположению пользователя
        return this.details.shopPrices.filter((sdp: GroceryProductShopDivisionPrice) => shopId === sdp.shopDivision.shop.id);
    }


    getShopDivisionDistance(shopDivision: ShopDivision): string {
        return '120 м'; // TODO
    }


    protected loadProductDetails(productId: number): void {
        this.screenState = AddGroceryProductScreenState.LOADING;
        this.added = false;
        this.adding = false;
        this.expandedShopIndex = null;
        this.quantityForm.setFormValue('count', AddGroceryProductForm.MIN_QUANTITY);
        this.cdRef.markForCheck();

        this.groceryProductService.getGroceryProductDetails(productId).subscribe({
            next: (details: GroceryProductFullDetails) => {
                this.details = details;
                this.screenState = AddGroceryProductScreenState.PRODUCT;
                this.cdRef.markForCheck();
            },
            error: (error: any) => {
                this.errorProcessor.processError(error);
                this.errorProductId = productId;
                this.screenState = AddGroceryProductScreenState.ERROR;
                this.cdRef.markForCheck();
            },
        });
    }


    private buildNameParts(name: string, query: string): Array<SearchSuggestionNamePartModel> {
        const lowerName: string = name.toLowerCase();
        const lowerQuery: string = query.toLowerCase();
        const index: number = lowerName.indexOf(lowerQuery);

        if (index === -1) {
            return [{ text: name, highlighted: false }];
        }

        const parts: Array<SearchSuggestionNamePartModel> = [];
        if (index > 0) {
            parts.push({ text: name.slice(0, index), highlighted: false });
        }

        parts.push({ text: name.slice(index, index + query.length), highlighted: true });

        if (index + query.length < name.length) {
            parts.push({ text: name.slice(index + query.length), highlighted: false });
        }

        return parts;
    }


    protected pluralizeShops(count: number): string {
        const mod10: number = count % 10;
        const mod100: number = count % 100;

        if (mod100 >= 11 && mod100 <= 19) {
            return 'магазинов';
        }
        if (mod10 === 1) {
            return 'магазин';
        }
        if (mod10 >= 2 && mod10 <= 4) {
            return 'магазина';
        }
        return 'магазинов';
    }


    private showToast(text: string): void {
        if (this.toastTimer !== null) {
            clearTimeout(this.toastTimer);
        }

        this.toastText = text;
        this.toastVisible = true;
        this.cdRef.markForCheck();
        this.toastTimer = setTimeout(() => {
            this.toastVisible = false;
            this.cdRef.markForCheck();
        }, TOAST_VISIBLE_MS);
    }


    get qtyValue(): number {
        return this.quantityForm.value?.count ?? AddGroceryProductForm.MIN_QUANTITY;
    }


    get minusDisabled(): boolean {
        return this.qtyValue <= AddGroceryProductForm.MIN_QUANTITY;
    }


    get plusDisabled(): boolean {
        return this.qtyValue >= AddGroceryProductForm.MAX_QUANTITY;
    }


    /**
     * Итог в CTA — цена лучшего (минимального) магазина × количество
     */
    get ctaTotal(): number {
        if (!this.details || !this.details.bestPrice) {
            return 0;
        }

        return this.details.bestPrice.price * this.qtyValue;
    }


    get trendBadgeClass(): string {
        return this.details?.priceTrend === PriceTrend.DOWN ? 'add-grocery-product__price-badge--good' : '';
    }
}
