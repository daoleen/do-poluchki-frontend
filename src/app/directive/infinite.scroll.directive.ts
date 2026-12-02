import { Directive, ElementRef, EventEmitter, inject, OnDestroy, OnInit, Output } from '@angular/core';


@Directive({
    selector: '[appInfiniteScroll]',
    standalone: false,
})
export class InfiniteScrollDirective implements OnInit, OnDestroy {
    private el: ElementRef = inject(ElementRef);
    private observer!: IntersectionObserver;


    @Output()
    scrolled: EventEmitter<void> = new EventEmitter<void>();


    ngOnInit(): void {
        this.observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                this.scrolled.emit();
            }
        }, { rootMargin: '150px' });

        this.observer.observe(this.el.nativeElement);
    }


    ngOnDestroy(): void {
        this.observer.disconnect();
    }
}
