import { Service } from '@angular/core';
import { Observable, of } from 'rxjs';
import { ShoppingCartInfo } from '../domain/shopping.cart.info';
import { Currency } from '../enums/currency';


@Service()
export class ShoppingCartService {

    getShoppingCartInfo(): Observable<ShoppingCartInfo> {
        // TODO: not implemented
        const result = new ShoppingCartInfo(8, 82.30, Currency.BYN);
        return of(result);
    }

}
