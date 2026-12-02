import { InfiniteScrollDirective } from './infinite.scroll.directive';
import { ElementRef, runInInjectionContext, Injector } from '@angular/core';
import { TestBed } from '@angular/core/testing';

describe('InfiniteScrollDirective', () => {
    it('should create an instance', () => {
        TestBed.configureTestingModule({
            providers: [
                { provide: ElementRef, useValue: { nativeElement: document.createElement('div') } }
            ]
        });
        const injector = TestBed.inject(Injector);
        const directive = runInInjectionContext(injector, () => new InfiniteScrollDirective());
        (directive as any).observer = { disconnect: () => {} };
        expect(directive).toBeTruthy();
    });
});
