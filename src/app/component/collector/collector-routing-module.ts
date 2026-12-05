import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CollectorHunterComponent } from './collector-hunter/collector-hunter.component';


const routes: Routes = [
    {
        path: 'hunter',
        component: CollectorHunterComponent
    }
];


@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule],
})
export class CollectorRoutingModule {}
