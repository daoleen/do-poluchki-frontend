import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CollectorHunterComponent } from './collector-hunter.component';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import Keycloak from 'keycloak-js';
import { TimeAgoPipe } from '../../../pipe/time.ago.pipe';
import { InfiniteScrollDirective } from '../../../directive/infinite.scroll.directive';
import { MatProgressSpinner } from '@angular/material/progress-spinner';

describe('CollectorHunterComponent', () => {
    let component: CollectorHunterComponent;
    let fixture: ComponentFixture<CollectorHunterComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [CollectorHunterComponent, TimeAgoPipe, InfiniteScrollDirective],
            imports: [MatProgressSpinner],
            providers: [
                provideHttpClient(),
                provideHttpClientTesting(),
                { provide: Keycloak, useValue: {} }
            ]
        }).compileComponents();

        fixture = TestBed.createComponent(CollectorHunterComponent);
        component = fixture.componentInstance;
        await fixture.whenStable();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
