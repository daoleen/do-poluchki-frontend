import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MarketplacesComponent } from './marketplaces.component';

describe('MarketplacesComponent', () => {
    let component: MarketplacesComponent;
    let fixture: ComponentFixture<MarketplacesComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [MarketplacesComponent],
        }).compileComponents();

        fixture = TestBed.createComponent(MarketplacesComponent);
        component = fixture.componentInstance;
        await fixture.whenStable();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
