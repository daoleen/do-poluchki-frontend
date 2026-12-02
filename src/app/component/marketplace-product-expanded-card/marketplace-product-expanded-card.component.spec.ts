import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MarketplaceProductExpandedCardComponent } from './marketplace-product-expanded-card.component';

describe('MarketplaceProductCardComponent', () => {
    let component: MarketplaceProductExpandedCardComponent;
    let fixture: ComponentFixture<MarketplaceProductExpandedCardComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [MarketplaceProductExpandedCardComponent],
        }).compileComponents();

        fixture = TestBed.createComponent(MarketplaceProductExpandedCardComponent);
        component = fixture.componentInstance;
        await fixture.whenStable();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
