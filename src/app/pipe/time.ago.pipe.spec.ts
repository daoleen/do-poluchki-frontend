import { TestBed } from '@angular/core/testing';
import { ChangeDetectorRef } from '@angular/core';
import { TimeAgoPipe } from './time.ago.pipe';

describe('TimeAgoPipe', () => {
    it('create an instance', () => {
        TestBed.configureTestingModule({
            providers: [ChangeDetectorRef]
        });
        const pipe = TestBed.runInInjectionContext(() => new TimeAgoPipe());
        expect(pipe).toBeTruthy();
    });
});
