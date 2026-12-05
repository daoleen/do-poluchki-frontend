import { ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { ShoppingCart } from '../../domain/shopping.cart';
import { ShoppingCartService } from '../../service/shopping.cart.service';
import { ErrorProcessorService } from '../../service/error.processor.service';
import { DateUtil } from '../../util/date.util';
import { Month } from '../../enums/month';
import { GroceryProductShopPrice } from '../../domain/grocery.product.shop.price';
import { GroceryProduct } from '../../domain/grocery.product';
import { ShoppingCartItem } from '../../domain/shopping.cart.item';
import { ShoppingCartShopItems } from '../../model/shopping.cart.shop.items';
import { Shop } from '../../domain/shop';


@Component({
    selector: 'app-product-cart',
    standalone: false,
    styleUrl: './product-cart.component.scss',
    templateUrl: './product-cart.component.html',
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProductCartComponent implements OnInit {
    readonly routeColors: string[] = [
        '#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A', '#98D8C8',
        '#F7DC6F', '#BB8FCE', '#82E0AA', '#F1948A', '#85C1E9',
        '#F8C471', '#73C6B6', '#D7BDE2', '#A3E4D7', '#FAD7A0',
        '#EDBB99', '#AED6F1', '#A9DFBF', '#F5B7B1', '#D2B4DE',
        '#76D7C4', '#F9E79F', '#85929E', '#5DADE2', '#58D68D',
        '#EB984E', '#AF7AC5', '#5499C7', '#48C9B0', '#F4D03F'
    ];

    selectedShopFilter: Shop = null;
    shoppingCart: ShoppingCart = null;
    productPricesInShops: Map<number, Array<GroceryProductShopPrice>> = new Map<number, Array<GroceryProductShopPrice>>();
    expandedShopItems: ShoppingCartShopItems = null;

    /**
     * Количество магазинов в которых покупаем все продукты наиболее оптимизированным способом
     * Тут дело в том, что количество магазинов где само дешево может быть например 15, но пользователь же не побежит во все
     * Поэтому он тут может указать maxShops (скажем 3) и ему будут показаны максимально близкие друг от друга 3 магазина
     * с наиболее дешевыми ценами
     */
    maxShops: number = 0;


    constructor(private shoppingCartService: ShoppingCartService, private errorProcessor: ErrorProcessorService,
        private cdRef: ChangeDetectorRef)
    {
    }


    ngOnInit(): void {
        this.shoppingCartService.getShoppingCart().subscribe({
            next: (cart: ShoppingCart) => {
                this.shoppingCart = cart;
                this.maxShops = this.shoppingCart.shopsCount;

                if (this.shoppingCart.items.length > 0) {
                    const firstProductId: number = this.shoppingCart.items[0].product.product.id;
                    this.shoppingCartService.getProductPricesInShops([firstProductId]).subscribe({
                        next: (shopPrices: Array<GroceryProductShopPrice>) => {
                            this.onGroceryProductShopPrices(shopPrices);
                            this.cdRef.markForCheck();
                        }, error: (error: any) => {
                            this.errorProcessor.processError(error);
                            this.cdRef.markForCheck();
                        }
                    });
                }

                this.cdRef.markForCheck();
            }, error: (error: any) => {
                this.errorProcessor.processError(error);
                this.cdRef.markForCheck();
            }
        });
    }


    getRouteColor(index: number): string {
        // Оператор % зациклит цвета, если элементов окажется больше 30
        return this.routeColors[index % this.routeColors.length];
    }


    onShopItemsClicked(shopItems: ShoppingCartShopItems): void {
        if (shopItems.shopDivision.id === this.expandedShopItems?.shopDivision.id) {
            this.expandedShopItems = null;
        } else {
            this.expandedShopItems = shopItems;
        }

        this.cdRef.markForCheck();
    }


    onShopSelectChanged(): void {
        // TODO: логика фильтрации
        this.cdRef.markForCheck();
    }


    expandProductPricesInShops(productId: number): void {
        if (this.productPricesInShops.has(productId)) {
            // collapse
            this.productPricesInShops.delete(productId);
            this.cdRef.markForCheck();
        } else {
            this.shoppingCartService.getProductPricesInShops([productId], null).subscribe({
                next: (shopPrices: Array<GroceryProductShopPrice>) => {
                    this.onGroceryProductShopPrices(shopPrices);
                    this.cdRef.markForCheck();
                }, error: (error: any) => {
                    this.errorProcessor.processError(error);
                    this.cdRef.markForCheck();
                }
            });
        }
    }


    private onGroceryProductShopPrices(shopPrices: Array<GroceryProductShopPrice>): void {
        shopPrices.forEach((shopPrice: GroceryProductShopPrice) => {
            if (!this.productPricesInShops.has(shopPrice.groceryProductId)) {
                this.productPricesInShops.set(shopPrice.groceryProductId, []);
            }

            this.productPricesInShops.get(shopPrice.groceryProductId).push(shopPrice);
        });
    }


    protected getCartProduct(id: number): GroceryProduct {
        return this.shoppingCart.items.find((item: ShoppingCartItem) => item.product.product.id === id)?.product.product;
    }


    protected getCartProductsCount(id: number): number {
        return this.shoppingCart.items.find((item: ShoppingCartItem) => item.product.product.id === id)?.count;
    }


    get monthEconomy(): number {
        const periodEconomy: number = this.shoppingCart.economy;
        const now: Date = new Date();
        const endDate: Date = this.shoppingCart.expirationDate;
        const daysInCurrentMonth: number = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
        const cartPeriodSeconds: number = (endDate.getTime() - now.getTime()) / 1000;
        return periodEconomy / cartPeriodSeconds * (daysInCurrentMonth * 24*60*60);
    }


    get currentMonth(): Month {
        const now: Date = new Date();
        return DateUtil.getMonthOfDate(now);
    }
}
