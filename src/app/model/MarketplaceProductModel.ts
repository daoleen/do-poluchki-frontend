import { MarketplaceProduct } from '../domain/marketplace.product';


export class MarketplaceProductModel extends MarketplaceProduct {
    expanded: boolean;


    constructor(product: MarketplaceProduct) {
        super(product.id, product.articleNo, product.name, product.marketplaceType, product.photo, product.subtitle, product.price,
            product.oldPrice, product.targetPrice, product.currency, product.discountPercent, product.createdDate);
        this.expanded = false;
    }
}
