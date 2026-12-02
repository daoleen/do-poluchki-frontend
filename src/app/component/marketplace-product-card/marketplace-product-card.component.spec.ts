import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MarketplaceProductCardComponent } from './marketplace-product-card.component';

describe('MarketplaceProductCardComponent', () => {
    let component: MarketplaceProductCardComponent;
    let fixture: ComponentFixture<MarketplaceProductCardComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [MarketplaceProductCardComponent],
        }).compileComponents();

        fixture = TestBed.createComponent(MarketplaceProductCardComponent);
        component = fixture.componentInstance;
        await fixture.whenStable();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
