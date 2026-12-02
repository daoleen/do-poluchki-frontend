import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MarketplacesComponent } from './marketplaces.component';
import { MarketService } from '../../service/market.service';
import { ErrorProcessorService } from '../../service/error.processor.service';
import { UserService } from '../../service/user.service';
import { of } from 'rxjs';
import { Slice } from '../../domain/slice';
import { Sort } from '../../domain/sort';

describe('MarketplacesComponent', () => {
    let component: MarketplacesComponent;
    let fixture: ComponentFixture<MarketplacesComponent>;

    beforeEach(async () => {
        const marketServiceMock = {
            getConnectedMarketplaces: () => of([]),
            getMarketplaceProducts: () => of(new Slice([], 5, 0, false, new Sort('createdDate', 'DESC')))
        };
        const errorProcessorMock = {
            processError: () => {}
        };
        const userServiceMock = {
            getCurrentUser: () => of(null)
        };

        await TestBed.configureTestingModule({
            declarations: [MarketplacesComponent],
            providers: [
                { provide: MarketService, useValue: marketServiceMock },
                { provide: ErrorProcessorService, useValue: errorProcessorMock },
                { provide: UserService, useValue: userServiceMock }
            ]
        }).compileComponents();

        fixture = TestBed.createComponent(MarketplacesComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
        await fixture.whenStable();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
