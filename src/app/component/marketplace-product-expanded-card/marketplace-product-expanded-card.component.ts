import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { MarketplaceProductModel } from '../../model/MarketplaceProductModel';
import { MarketplaceType } from '../../enums/marketplace.type';


@Component({
    selector: 'app-marketplace-product-expanded-card',
    standalone: false,
    styleUrl: './marketplace-product-expanded-card.component.scss',
    templateUrl: './marketplace-product-expanded-card.component.html',
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class MarketplaceProductExpandedCardComponent {
    protected readonly MarketplaceType = MarketplaceType;

    @Input()
    product: MarketplaceProductModel;


    onClick(): void {
        this.product.expanded = !this.product.expanded;
    }
}
