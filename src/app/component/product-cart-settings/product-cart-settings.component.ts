import { ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Shop } from '../../domain/shop';
import { ShopService } from '../../service/shop.service';
import { GroceryProductService } from '../../service/grocery.product.service';
import { ErrorProcessorService } from '../../service/error.processor.service';
import { ProductCartSettings } from '../../domain/product.cart.settings';
import { Location } from '../../domain/location';
import { TransportationMode } from '../../enums/transportation.mode';
import { forkJoin, Observable } from 'rxjs';
import { ColorUtil } from '../../util/color.util';
import { Router } from '@angular/router';


@Component({
    selector: 'app-product-cart-settings',
    standalone: false,
    styleUrl: './product-cart-settings.component.scss',
    templateUrl: './product-cart-settings.component.html',
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProductCartSettingsComponent implements OnInit {
    protected readonly TransportationMode = TransportationMode;
    private readonly defaultSettings: ProductCartSettings = new ProductCartSettings(new Location(53.9, 27.5),
        3, 75, TransportationMode.WALK, 0.3, []);

    isLoading: boolean = false;
    availableShops: Array<Shop> = null;
    settings: ProductCartSettings = null;

    // Секция «Район поиска»
    locationLabel: string = 'Нажмите для выбора района';
    geoDetecting: boolean = false;

    // Сохранение / тосты
    saving: boolean = false;
    toastMessage: string = '';
    toastVisible: boolean = false;
    private toastTimeoutId: any = null;


    constructor(private shopService: ShopService, private productService: GroceryProductService, private router: Router,
        private errorProcessor: ErrorProcessorService, private cdRef: ChangeDetectorRef)
    {
    }


    ngOnInit(): void {
        this.loadData();
    }


    loadData(): void {
        this.isLoading = true;

        const availableShopsObservable: Observable<Array<Shop>> = this.shopService.getAvailableShops();
        const productCartSettings: Observable<ProductCartSettings> = this.productService.getProductCartSettings();

        forkJoin([availableShopsObservable, productCartSettings]).subscribe({
            next: (result: [Array<Shop>, ProductCartSettings]) => {
                const shops: Array<Shop> = result[0];
                const settings: ProductCartSettings = result[1];

                this.availableShops = shops;
                this.settings = settings;
                this.isLoading = false;
                this.cdRef.markForCheck();
            },
            error: (error: any) => {
                this.errorProcessor.processError(error);
                this.isLoading = false;
                this.cdRef.markForCheck();
            }
        });
    }


    onResetClicked(): void {
        if (!confirm('Сбросить все настройки к значениям по умолчанию?')) {
            return;
        }

        this.settings = this.defaultSettings.clone();
        this.showToast('Настройки сброшены');
        this.cdRef.markForCheck();
    }


    onSaveClicked(): void {
        if (this.saving) {
            return;
        }

        this.saving = true;
        this.cdRef.markForCheck();

        this.productService.updateProductCartSettings(this.settings).subscribe({
            next: () => {
                this.saving = false;
                this.showToast('Настройки сохранены!');

                setTimeout(() => {
                    this.router.navigate(['cart']).then();
                }, 1000);

                this.cdRef.markForCheck();
            },
            error: (error: any) => {
                this.saving = false;
                this.errorProcessor.processError(error);
                this.showToast('Не удалось сохранить настройки');
                this.cdRef.markForCheck();
            }
        });
    }


    onToggleLocation(): void {
        if (this.settings.location) {
            this.settings.location = null;
        } else {
            this.settings.location = new Location(this.defaultSettings.location.latitude, this.defaultSettings.location.longitude);
        }

        this.cdRef.markForCheck();
    }


    onToggleMaxShopsCount(): void {
        if (this.settings.maxShopsCount) {
            this.settings.maxShopsCount = null;
        } else {
            this.settings.maxShopsCount = this.defaultSettings.maxShopsCount;
        }

        this.cdRef.markForCheck();
    }


    onToggleMaxShoppingTimeMinutes(): void {
        if (this.settings.maxShoppingTimeMinutes) {
            this.settings.maxShoppingTimeMinutes = null;
        } else {
            this.settings.maxShoppingTimeMinutes = this.defaultSettings.maxShoppingTimeMinutes;
        }

        this.cdRef.markForCheck();
    }


    onToggleTransportationMode(): void {
        if (this.settings.transportationMode) {
            this.settings.transportationMode = null;
        } else {
            this.settings.transportationMode = this.defaultSettings.transportationMode;
        }

        this.cdRef.markForCheck();
    }


    selectTransportationMode(mode: TransportationMode): void {
        this.settings.transportationMode = mode;
        this.cdRef.markForCheck();
    }


    onToggleMinDiscountAmountForAdditionalShop(): void {
        if (this.settings.minDiscountAmountForAdditionalShop) {
            this.settings.minDiscountAmountForAdditionalShop = null;
        } else {
            this.settings.minDiscountAmountForAdditionalShop = this.defaultSettings.minDiscountAmountForAdditionalShop;
        }

        this.cdRef.markForCheck();
    }


    onToggleExcludedShopIds(): void {
        if (this.settings.excludedShopIds) {
            this.settings.excludedShopIds = null;
        } else {
            this.settings.excludedShopIds = [...this.defaultSettings.excludedShopIds];
        }
    }


    onShopPreferenceChanged(shop: Shop, event: Event): void {
        const checked: boolean = (event.target as HTMLInputElement).checked;
        if (checked) {
            this.settings.excludedShopIds = this.settings.excludedShopIds.filter((id: number) => id !== shop.id);
        } else {
            this.settings.excludedShopIds.push(shop.id);
        }

        this.cdRef.markForCheck();
    }


    detectLocation(): void {
        if (this.geoDetecting) {
            return;
        }

        if (!navigator.geolocation) {
            this.locationLabel = 'Геолокация не поддерживается';
            this.cdRef.markForCheck();
            return;
        }

        this.geoDetecting = true;
        this.locationLabel = 'Определяем местоположение...';
        this.cdRef.markForCheck();

        navigator.geolocation.getCurrentPosition(
            (position: GeolocationPosition) => {
                this.geoDetecting = false;
                this.settings.location = new Location(position.coords.latitude, position.coords.longitude);
                this.showToast('Местоположение определено!');
                this.cdRef.markForCheck();
            },
            (error: GeolocationPositionError) => {
                this.geoDetecting = false;
                this.locationLabel = 'Не удалось определить. Нажмите на карту.';
                this.showToast('Разрешите доступ к геолокации');
                this.cdRef.markForCheck();
            },
            { enableHighAccuracy: true, timeout: 5000 }
        );
    }


    getShopIconBackground(index: number): string {
        const colors: Array<string> = ColorUtil.SHOP_COLORS;
        return colors[index % colors.length];
    }


    hasShopLogo(shop: Shop): boolean {
        return shop.logo != null && shop.logo !== '';
    }


    getShopLetter(shop: Shop): string {
        return (shop.name && shop.name.length > 0) ? shop.name.charAt(0) : '?';
    }


    getShopSubtitle(shop: Shop): string {
        return this.isShopExcluded(shop) ? 'Не включена в маршрут' : 'Учитывается в поиске';
    }


    isShopExcluded(shop: Shop): boolean {
        return this.settings.excludedShopIds.includes(shop.id);
    }


    showToast(message: string): void {
        if (this.toastTimeoutId !== null) {
            clearTimeout(this.toastTimeoutId);
        }

        this.toastMessage = message;
        this.toastVisible = true;
        this.toastTimeoutId = setTimeout(() => {
            this.toastVisible = false;
            this.toastTimeoutId = null;
            this.cdRef.markForCheck();
        }, 2500);
        this.cdRef.markForCheck();
    }


    get saveButtonText(): string {
        if (this.saving) {
            return 'Сохранение...';
        }

        return 'Сохранить настройки';
    }
}
