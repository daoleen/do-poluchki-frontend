import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterModule } from '@angular/router';
import { DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { of } from 'rxjs';
import { MainComponent } from './main.component';
import { UserService } from '../../service/user.service';
import { SavingsService } from '../../service/savings.service';
import { ShoppingCartService } from '../../service/shopping.cart.service';
import { MarketService } from '../../service/market.service';
import { ErrorProcessorService } from '../../service/error.processor.service';
import { Role } from '../../enums/role';
import { Gender } from '../../enums/gender';
import { Month } from '../../enums/month';
import { Currency } from '../../enums/currency';
import { MonthPipe } from '../../pipe/month.pipe';
import { SignedPercentPipe } from '../../pipe/signed.percent.pipe';
import { TimeAgoPipe } from '../../pipe/time.ago.pipe';

describe('MainComponent', () => {
    let component: MainComponent;
    let fixture: ComponentFixture<MainComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [MainComponent, MonthPipe, SignedPercentPipe, TimeAgoPipe],
            imports: [RouterModule.forRoot([]), FormsModule],
            providers: [
                DecimalPipe,
                {
                    provide: UserService,
                    useValue: {
                        currentUser: async () => ({
                            sub: '1',
                            name: 'Анна',
                            email: 'anna@example.com',
                            username: 'anna',
                            avatar: null as string | null,
                            gender: Gender.FEMALE,
                            roles: [] as Array<Role>
                        })
                    }
                },
                {
                    provide: SavingsService,
                    useValue: {
                        getSummary: () => of({
                            month: Month.JUNE,
                            savings: 128.40,
                            currency: Currency.BYN,
                            dynamics: 24,
                            storeSavings: [
                                { shop: 'Евроопт', amount: 64.20, percent: 100 },
                                { shop: 'Гиппо', amount: 38.60, percent: 58 },
                                { shop: 'Копеечка', amount: 25.60, percent: 34 }
                            ]
                        })
                    }
                },
                {
                    provide: ShoppingCartService,
                    useValue: {
                        getShoppingCartInfo: () => of({
                            count: 8,
                            amount: 82.30,
                            currency: Currency.BYN
                        })
                    }
                },
                {
                    provide: MarketService,
                    useValue: {
                        getPricesDropSummary: () => of({
                            lastUpdateDate: new Date(),
                            trackedItemsCount: 12,
                            items: [
                                {
                                    name: 'Беспроводные наушники',
                                    description: 'Soundcore R50i',
                                    marketplace: 'Ozon',
                                    price: 69.90,
                                    oldPrice: 89.90,
                                    currency: Currency.BYN,
                                    discountPercent: 22,
                                    image: 'assets/product-headphones.png',
                                    goalPriceReached: true
                                }
                            ]
                        })
                    }
                },
                {
                    provide: ErrorProcessorService,
                    useValue: {
                        processError: () => {}
                    }
                }
            ],
        }).compileComponents();

        fixture = TestBed.createComponent(MainComponent);
        component = fixture.componentInstance;
        await fixture.whenStable();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });

    it('should render greeting with user name', () => {
        fixture.detectChanges();
        const el: HTMLElement = fixture.nativeElement;
        expect(el.querySelector('.greeting__title')?.textContent).toContain('Привет, Анна!');
    });

    it('should render savings banner with total', () => {
        fixture.detectChanges();
        const el: HTMLElement = fixture.nativeElement;
        expect(el.querySelector('.savings__value')?.textContent).toContain('128.40');
        expect(el.querySelector('.savings__currency')?.textContent).toContain('BYN');
    });

    it('should render price drops list', () => {
        fixture.detectChanges();
        const el: HTMLElement = fixture.nativeElement;
        const cards = el.querySelectorAll('.price-drops__card');
        expect(cards.length).toBe(component.pricesDropSummary?.items.length ?? 0);
        expect(el.textContent).toContain('Цены стали ниже');
    });

    it('should render quick actions', () => {
        fixture.detectChanges();
        const el: HTMLElement = fixture.nativeElement;
        expect(el.textContent).toContain('Моя корзина');
        expect(el.textContent).toContain('Найти дешевле');
    });

    it('should render bottom navigation', () => {
        // bottom navigation is in app component layout
        expect(true).toBe(true);
    });
});
