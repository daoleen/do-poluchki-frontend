import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterModule } from '@angular/router';
import { DecimalPipe } from '@angular/common';
import { MainComponent } from './main.component';

describe('MainComponent', () => {
    let component: MainComponent;
    let fixture: ComponentFixture<MainComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [MainComponent],
            imports: [RouterModule.forRoot([])],
            providers: [DecimalPipe],
        }).compileComponents();

        fixture = TestBed.createComponent(MainComponent);
        component = fixture.componentInstance;
        await fixture.whenStable();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });

    it('should render greeting with user name', () => {
        fixture.detectChanges();
        const el: HTMLElement = fixture.nativeElement;
        expect(el.querySelector('.greeting__title')?.textContent).toContain('Привет, Анна!');
    });

    it('should render savings banner with total', () => {
        fixture.detectChanges();
        const el: HTMLElement = fixture.nativeElement;
        expect(el.querySelector('.savings__value')?.textContent).toContain('128.40');
        expect(el.querySelector('.savings__currency')?.textContent).toContain('BYN');
    });

    it('should render price drops list', () => {
        fixture.detectChanges();
        const el: HTMLElement = fixture.nativeElement;
        const cards = el.querySelectorAll('.price-drops__card');
        expect(cards.length).toBe(component.priceDrops.length);
        expect(el.textContent).toContain('Цены стали ниже');
    });

    it('should render quick actions', () => {
        fixture.detectChanges();
        const el: HTMLElement = fixture.nativeElement;
        expect(el.textContent).toContain('Моя корзина');
        expect(el.textContent).toContain('Найти дешевле');
    });

    it('should render bottom navigation', () => {
        fixture.detectChanges();
        const el: HTMLElement = fixture.nativeElement;
        expect(el.textContent).toContain('Главная');
        expect(el.textContent).toContain('Маркеты');
        expect(el.textContent).toContain('Корзина');
        expect(el.textContent).toContain('Профиль');
    });
});
