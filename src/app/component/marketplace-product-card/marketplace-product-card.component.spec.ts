import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MarketplaceProductCardComponent } from './marketplace-product-card.component';
import { MarketplaceProductModel } from '../../model/MarketplaceProductModel';
import { MarketplaceProduct } from '../../domain/marketplace.product';
import { MarketplaceType } from '../../enums/marketplace.type';
import { Currency } from '../../enums/currency';

describe('MarketplaceProductCardComponent', () => {
    let component: MarketplaceProductCardComponent;
    let fixture: ComponentFixture<MarketplaceProductCardComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [MarketplaceProductCardComponent],
        }).compileComponents();

        fixture = TestBed.createComponent(MarketplaceProductCardComponent);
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
