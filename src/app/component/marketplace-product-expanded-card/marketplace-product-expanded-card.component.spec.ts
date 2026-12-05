import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MarketplaceProductExpandedCardComponent } from './marketplace-product-expanded-card.component';
import { MarketplaceProductModel } from '../../model/MarketplaceProductModel';
import { MarketplaceProduct } from '../../domain/marketplace.product';
import { MarketplaceType } from '../../enums/marketplace.type';
import { Currency } from '../../enums/currency';

describe('MarketplaceProductExpandedCardComponent', () => {
    let component: MarketplaceProductExpandedCardComponent;
    let fixture: ComponentFixture<MarketplaceProductExpandedCardComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [MarketplaceProductExpandedCardComponent],
        }).compileComponents();

        fixture = TestBed.createComponent(MarketplaceProductExpandedCardComponent);
        component = fixture.componentInstance;
        component.product = new MarketplaceProductModel(
            new MarketplaceProduct(1, '123', 'Test Product', MarketplaceType.OZON, 'photo.jpg', 'subtitle', 100, 120, 90, Currency.BYN, 10, new Date())
        );
        fixture.detectChanges();
        await fixture.whenStable();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
