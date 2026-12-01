import { ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { UserPrincipal } from '../../domain/user.principal';
import { UserService } from '../../service/user.service';
import { SavingsSummary } from '../../domain/savings.summary';
import { SavingsService } from '../../service/savings.service';
import { ErrorProcessorService } from '../../service/error.processor.service';
import { Month } from '../../enums/month';
import { EnumUtil } from '../../util/enum.util';
import { ShoppingCartInfo } from '../../domain/shopping.cart.info';
import { ShoppingCartService } from '../../service/shopping.cart.service';
import { MarketService } from '../../service/market.service';
import { PricesDropSummary } from '../../domain/prices.drop.summary';
import { Gender } from '../../enums/gender';


@Component({
    selector: 'app-main',
    standalone: false,
    styleUrl: './main.component.scss',
    templateUrl: './main.component.html',
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class MainComponent implements OnInit {
    protected readonly Month = Month;
    protected readonly Gender = Gender;
    user: UserPrincipal|null = null;
    savingsSummary: SavingsSummary = null;
    shoppingCartInfo: ShoppingCartInfo = null;
    pricesDropSummary: PricesDropSummary = null;


    constructor(private userService: UserService, private savingsService: SavingsService, private shoppingCartService: ShoppingCartService,
        private marketService: MarketService, private errorProcessor: ErrorProcessorService, private cdRef: ChangeDetectorRef)
    {
    }


    async ngOnInit(): Promise<void> {
        this.user = await this.userService.currentUser();

        this.savingsService.getSummary().subscribe({
            next: (summary: SavingsSummary) => {
                this.savingsSummary = summary;
                this.cdRef.markForCheck();
            },
            error: (error: any) => {
                this.errorProcessor.processError(error);
                this.cdRef.markForCheck();
            }
        });

        this.shoppingCartService.getShoppingCartInfo().subscribe({
            next: (info: ShoppingCartInfo) => {
                this.shoppingCartInfo = info;
                this.cdRef.markForCheck();
            },
            error: (error: any) => {
                this.errorProcessor.processError(error);
                this.cdRef.markForCheck();
            }
        });

        this.marketService.getPricesDropSummary().subscribe({
            next: (summary: PricesDropSummary) => {
                this.pricesDropSummary = summary;
                this.cdRef.markForCheck();
            },
            error: (error: any) => {
                this.errorProcessor.processError(error);
                this.cdRef.markForCheck();
            }
        });

        this.cdRef.markForCheck();
    }


    onMonthChanged(event: any): void {
        console.log(event);
    }


    get months(): Array<Month> {
        return EnumUtil.getEnumValues(Month);
    }
}
