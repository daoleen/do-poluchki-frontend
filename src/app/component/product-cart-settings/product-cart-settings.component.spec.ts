import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProductCartSettingsComponent } from './product-cart-settings.component';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideHttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import Keycloak from 'keycloak-js';

describe('ProductCartSettingsComponent', () => {
    let component: ProductCartSettingsComponent;
    let fixture: ComponentFixture<ProductCartSettingsComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [ProductCartSettingsComponent],
            imports: [FormsModule],
            providers: [
                provideHttpClient(),
                provideHttpClientTesting(),
                {
                    provide: Keycloak,
                    useValue: {
                        authenticated: false,
                    },
                },
            ],
        }).compileComponents();

        fixture = TestBed.createComponent(ProductCartSettingsComponent);
        component = fixture.componentInstance;
        await fixture.whenStable();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });
});




