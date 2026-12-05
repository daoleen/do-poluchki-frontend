import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { CollectorRoutingModule } from './collector-routing-module';
import { CollectorHunterComponent } from './collector-hunter/collector-hunter.component';
import { AppModule } from '../../app-module';
import { MatProgressSpinner } from '@angular/material/progress-spinner';


@NgModule({
    declarations: [CollectorHunterComponent],
    imports: [CommonModule, CollectorRoutingModule, AppModule, MatProgressSpinner],
})
export class CollectorModule {}
