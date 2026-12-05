import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CollectorHunterComponent } from './collector-hunter.component';

describe('CollectorHunterComponent', () => {
    let component: CollectorHunterComponent;
    let fixture: ComponentFixture<CollectorHunterComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [CollectorHunterComponent],
        }).compileComponents();

        fixture = TestBed.createComponent(CollectorHunterComponent);
        component = fixture.componentInstance;
        await fixture.whenStable();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
