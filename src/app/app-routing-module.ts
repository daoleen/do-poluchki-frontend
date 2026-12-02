import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from "./component/home.component/home.component";
import { UserGuard } from "./security/user.guard";
import { MainComponent } from './component/main/main.component';
import { MarketplacesComponent } from './component/marketplaces/marketplaces.component';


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
    }
];

@NgModule({
    imports: [RouterModule.forRoot(routes)],
    exports: [RouterModule],
})
export class AppRoutingModule {}
