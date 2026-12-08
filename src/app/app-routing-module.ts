import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from "./component/home.component/home.component";
import { UserGuard } from "./security/user.guard";
import { MainComponent } from './component/main/main.component';
import { MarketplacesComponent } from './component/marketplaces/marketplaces.component';
import { ProductCartComponent } from './component/product-cart/product-cart.component';
import { CollectorModule } from './component/collector/collector-module';
import { ShoppingListComponent } from './component/shopping-list/shopping-list.component';
import { AddGroceryProductComponent } from './component/add-grocery-product/add-grocery-product.component';
import { ProductCartSettingsComponent } from './component/product-cart-settings/product-cart-settings.component';


const routes: Routes = [
    {
        path: '',
        component: HomeComponent
    },
    {
        path: 'main',
        component: MainComponent,
        canActivate: [UserGuard]
    },
    {
        path: 'marketplaces',
        component: MarketplacesComponent,
        canActivate: [UserGuard]
    },
    {
        path: 'cart',
        component: ProductCartComponent,
        canActivate: [UserGuard]
    },
    {
        path: 'cart/add',
        component: AddGroceryProductComponent,
        canActivate: [UserGuard]
    },
    {
        path: 'cart/settings',
        component: ProductCartSettingsComponent,
        canActivate: [UserGuard]
    },
    {
        path: 'shopping-list',
        component: ShoppingListComponent,
        canActivate: [UserGuard]
    },
    {
        path: 'collector',
        loadChildren: () => CollectorModule,
        canActivate: [UserGuard]
    }
];

@NgModule({
    imports: [RouterModule.forRoot(routes)],
    exports: [RouterModule],
})
export class AppRoutingModule {}
