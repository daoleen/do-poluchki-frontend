import { Injector, NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { ServiceLocator } from './service/service.locator.service';
import { MatDrawer, MatDrawerContainer } from '@angular/material/sidenav';
import { HomeComponent } from './component/home.component/home.component';
import {
    AutoRefreshTokenService,
    createInterceptorCondition,
    INCLUDE_BEARER_TOKEN_INTERCEPTOR_CONFIG,
    IncludeBearerTokenCondition,
    includeBearerTokenInterceptor,
    provideKeycloak,
    UserActivityService,
    withAutoRefreshToken,
} from 'keycloak-angular';
import { HttpInterceptorFn, provideHttpClient, withInterceptors } from '@angular/common/http';
import { environment } from '../environments/environment';
import { MainComponent } from './component/main/main.component';
import { NgOptimizedImage } from '@angular/common';
import { MonthPipe } from './pipe/month.pipe';
import { SignedPercentPipe } from './pipe/signed.percent.pipe';
import { TimeAgoPipe } from './pipe/time.ago.pipe';
import { FormsModule } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';
import { MarketplacesComponent } from './component/marketplaces/marketplaces.component';
import { MarketplaceProductExpandedCardComponent } from './component/marketplace-product-expanded-card/marketplace-product-expanded-card.component';
import { MarketplaceProductCardComponent } from './component/marketplace-product-card/marketplace-product-card.component';
import { InfiniteScrollDirective } from './directive/infinite.scroll.directive';
import { MatProgressSpinner } from '@angular/material/progress-spinner';
import { ProductCartComponent } from './component/product-cart/product-cart.component';
import { PricePipe } from './pipe/price.pipe';
import { ProductUnitPipe } from './pipe/product.unit.pipe';
import { RelativeDatePipe } from './pipe/relative.date.pipe';
import { SplashScreenComponent } from './component/splash/splash-screen.component';
import { ShoppingListComponent } from './component/shopping-list/shopping-list.component';
import { AddShoppingItemSheetComponent } from './component/shopping-list/add-shopping-item-sheet/add-shopping-item-sheet.component';
import { MatBottomSheetModule } from '@angular/material/bottom-sheet';
import { AddGroceryProductComponent } from './component/add-grocery-product/add-grocery-product.component';
import { PriceChartComponent } from './component/add-grocery-product/price-chart/price-chart.component';
import { ProductCartSettingsComponent } from './component/product-cart-settings/product-cart-settings.component';

const escapedApiUrl = environment.apiUrl.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const apiCondition = createInterceptorCondition<IncludeBearerTokenCondition>({
    urlPattern: new RegExp(`^${escapedApiUrl}(\\/.*?)?$`, 'i'),
    bearerPrefix: 'Bearer',
});

export const httpTargetInterceptor: HttpInterceptorFn = (req, next) => {
    if (req.url.startsWith('/') && !req.url.startsWith('/assets')) {
        req = req.clone({ url: environment.apiUrl + req.url });
    }

    return next(req);
};

@NgModule({
    declarations: [
        App,
        HomeComponent,
        MainComponent,
        MonthPipe,
        SignedPercentPipe,
        TimeAgoPipe,
        MarketplacesComponent,
        MarketplaceProductExpandedCardComponent,
        MarketplaceProductCardComponent,
        InfiniteScrollDirective,
        ProductCartComponent,
        PricePipe,
        ProductUnitPipe,
        RelativeDatePipe,
        SplashScreenComponent,
        ShoppingListComponent,
        AddShoppingItemSheetComponent,
        AddGroceryProductComponent,
        PriceChartComponent,
        ProductCartSettingsComponent,
    ],
    imports: [
        BrowserModule,
        AppRoutingModule,
        MatDrawerContainer,
        MatDrawer,
        NgOptimizedImage,
        FormsModule,
        ReactiveFormsModule,
        MatProgressSpinner,
        MatBottomSheetModule,
    ],
    providers: [
        provideBrowserGlobalErrorListeners(),
        provideKeycloak({
            config: {
                url: environment.keycloakUrl,
                realm: 'do-poluchki-app',
                clientId: 'do-poluchki-angular',
            },
            initOptions: {
                onLoad: 'check-sso',
                silentCheckSsoRedirectUri: window.location.origin + '/assets/silent-check-sso.html',
            },
            features: [
                withAutoRefreshToken({
                    onInactivityTimeout: 'logout',
                    sessionTimeout: 600_000,
                }),
            ],
            providers: [AutoRefreshTokenService, UserActivityService],
        }),
        { provide: INCLUDE_BEARER_TOKEN_INTERCEPTOR_CONFIG, useValue: [apiCondition] },
        provideHttpClient(withInterceptors([httpTargetInterceptor, includeBearerTokenInterceptor])),
    ],
    bootstrap: [App],
    exports: [InfiniteScrollDirective, TimeAgoPipe],
})
export class AppModule {
    constructor(private injector: Injector) {
        ServiceLocator.injector = injector;
    }
}
