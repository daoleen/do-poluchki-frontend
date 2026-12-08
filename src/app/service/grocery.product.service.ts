import { Service } from '@angular/core';
import { Observable, of, timer } from 'rxjs';
import { map } from 'rxjs/operators';
import { GroceryProduct } from '../domain/grocery.product';
import { ProductUnit } from '../enums/product.unit';
import { Currency } from '../enums/currency';
import { ShopService } from './shop.service';
import { GroceryShopProduct } from '../domain/grocery.shop.product';
import { GroceryProductFullDetails } from '../domain/grocery.product.full.details';
import { GroceryProductShopDivisionPrice } from '../domain/grocery.product.shop.division.price';
import { ProductCartSettings } from '../domain/product.cart.settings';
import { Location } from '../domain/location';
import { TransportationMode } from '../enums/transportation.mode';


/**
 * Мок-сервис каталога продуктов для экрана добавления в корзину.
 * TODO: заменить моки на реальный backend
 */
@Service()
export class GroceryProductService {

    public static readonly AVAILABLE_GROCERY_PRODUCTS: Array<GroceryProduct> = [
        new GroceryProduct(1, 23123829138091, 'Молоко 3.2%', ShopService.AVAILABLE_PRODUCT_CATEGORIES[0], null, 'Вкусное молоко от Савушки', ProductUnit.MILLILITER, 1000, 'Савушкин, Витебска обл.', new Date()),
        new GroceryProduct(2, 2312312338091, 'Хлебушек', ShopService.AVAILABLE_PRODUCT_CATEGORIES[3], null, 'Вкусный хлебушек', ProductUnit.GRAM, 350, 'Минский хлебопекарня, ул. Горецкого, 52А', new Date()),
        new GroceryProduct(3, 230002338091, 'Кефирчик', ShopService.AVAILABLE_PRODUCT_CATEGORIES[0], null, 'Вкусный кефир', ProductUnit.GRAM, 350, 'Минский кефир, ул. Гор, 12', new Date())
    ];

    public static readonly AVAILABLE_GROCERY_SHOP_PRODUCTS: Array<GroceryShopProduct> = [
        new GroceryShopProduct(GroceryProductService.AVAILABLE_GROCERY_PRODUCTS[0], ShopService.AVAILABLE_SHOP_DIVISIONS[0],
            2.89, 2.68, Currency.BYN, 1, new Date()
        ),

        new GroceryShopProduct(GroceryProductService.AVAILABLE_GROCERY_PRODUCTS[1], ShopService.AVAILABLE_SHOP_DIVISIONS[1],
            1.89, 3.68, Currency.BYN, 10, new Date()
        ),

        new GroceryShopProduct(GroceryProductService.AVAILABLE_GROCERY_PRODUCTS[2], ShopService.AVAILABLE_SHOP_DIVISIONS[1],
            1.89, 3.68, Currency.BYN, 10, new Date()
        )
    ];


    public static readonly AVAILABLE_PRODUCT_SHOP_DIVISION_PRICES: Array<GroceryProductShopDivisionPrice> = [
        new GroceryProductShopDivisionPrice(GroceryProductService.AVAILABLE_GROCERY_PRODUCTS[0].id, ShopService.AVAILABLE_SHOP_DIVISIONS[0], 1.21, Currency.BYN),
        new GroceryProductShopDivisionPrice(GroceryProductService.AVAILABLE_GROCERY_PRODUCTS[0].id, ShopService.AVAILABLE_SHOP_DIVISIONS[1], 1.31, Currency.BYN),
        new GroceryProductShopDivisionPrice(GroceryProductService.AVAILABLE_GROCERY_PRODUCTS[1].id, ShopService.AVAILABLE_SHOP_DIVISIONS[0], 1.01, Currency.BYN),
        new GroceryProductShopDivisionPrice(GroceryProductService.AVAILABLE_GROCERY_PRODUCTS[1].id, ShopService.AVAILABLE_SHOP_DIVISIONS[1], 1.71, Currency.BYN),
        new GroceryProductShopDivisionPrice(GroceryProductService.AVAILABLE_GROCERY_PRODUCTS[2].id, ShopService.AVAILABLE_SHOP_DIVISIONS[0], 1.91, Currency.BYN),
        new GroceryProductShopDivisionPrice(GroceryProductService.AVAILABLE_GROCERY_PRODUCTS[2].id, ShopService.AVAILABLE_SHOP_DIVISIONS[1], 1.41, Currency.BYN),
    ];


    public static readonly AVAILABLE_GROCERY_PRODUCT_FULL_DETAILS: Array<GroceryProductFullDetails> = [
        new GroceryProductFullDetails(
            GroceryProductService.AVAILABLE_GROCERY_PRODUCTS[0],
            [GroceryProductService.AVAILABLE_PRODUCT_SHOP_DIVISION_PRICES[0], GroceryProductService.AVAILABLE_PRODUCT_SHOP_DIVISION_PRICES[1]],
            [1.21, 1.09, 1.17, 1.51, 1.89],
            [GroceryProductService.AVAILABLE_GROCERY_SHOP_PRODUCTS[1], GroceryProductService.AVAILABLE_GROCERY_SHOP_PRODUCTS[2]]
        ),

        new GroceryProductFullDetails(
            GroceryProductService.AVAILABLE_GROCERY_PRODUCTS[1],
            GroceryProductService.AVAILABLE_PRODUCT_SHOP_DIVISION_PRICES,
            [5.21, 3.09, 4.17, 2.51, 1.89],
            GroceryProductService.AVAILABLE_GROCERY_SHOP_PRODUCTS
        ),
    ];


    public static PRODUCT_CART_SETTINGS: ProductCartSettings = new ProductCartSettings(new Location(123, 345),
        3, 75, TransportationMode.BIKE, 0.5,
        [ShopService.AVAILABLE_SHOPS[1].id]);


    getProductCartSettings(): Observable<ProductCartSettings> {
        return of(GroceryProductService.PRODUCT_CART_SETTINGS);
    }


    updateProductCartSettings(settings: ProductCartSettings): Observable<any> {
        console.log(settings);
        return of({});
    }


    /**
     * Поиск продуктов по названию / описанию / производителю
     */
    searchGroceryProducts(query: string): Observable<Array<GroceryProduct>> {
        const SEARCH_DELAY_MS = 500;
        const normalizedQuery: string = (query || '').trim().toLowerCase();

        return timer(SEARCH_DELAY_MS).pipe(
            map((): Array<GroceryProduct> => {
                if (!normalizedQuery) {
                    return [];
                }

                return GroceryProductService.AVAILABLE_GROCERY_PRODUCT_FULL_DETAILS
                    .filter((p: GroceryProductFullDetails) => {
                        const haystack: string = `${p.product.name} ${p.product.subtitle} ${p.product.manufacturer}`.toLowerCase();
                        return haystack.includes(normalizedQuery);
                    })
                    .map((pd: GroceryProductFullDetails) => {
                        return new GroceryProduct(pd.product.id, pd.product.barcode, pd.product.name, pd.product.category,
                            pd.product.photo, pd.product.subtitle, pd.product.unit, pd.product.unitCount, pd.product.manufacturer,
                            pd.product.createdDate);
                    });
            })
        );
    }

    /**
     * Детали продукта: цены в магазинах (по возрастанию), история цен и альтернативы.
     * Возвращает ошибку, если продукт с таким id не найден.
     */
    getGroceryProductDetails(productId: number): Observable<GroceryProductFullDetails> {
        const DETAILS_DELAY_MS = 600;

        return timer(DETAILS_DELAY_MS).pipe(
            map((): GroceryProductFullDetails => {

                const found = GroceryProductService.AVAILABLE_GROCERY_PRODUCT_FULL_DETAILS
                    .find((d: GroceryProductFullDetails) => d.product.id === productId);

                if (!found) {
                    throw new Error(`Product not found: ${productId}`);
                }

                return found;
            })
        );
    }

}
