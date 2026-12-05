import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { CollectorRoutingModule } from './collector-routing-module';
import { CollectorHunterComponent } from './collector-hunter/collector-hunter.component';


@NgModule({
    declarations: [CollectorHunterComponent],
    imports: [CommonModule, CollectorRoutingModule],
})
export class CollectorModule {}
