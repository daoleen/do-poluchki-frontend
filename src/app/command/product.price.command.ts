import { Currency } from '../enums/currency';


export class ProductPriceCommand {
    name: string;
    barcode: number;
    regularPrice: number;
    discountPrice: number;
    currency: Currency;
    shopId: number;
    shopAddress: string;    // это на случай, чтобы автоматом бакенд создал shopDivision если ее нет


    constructor(name: string, barcode: number, regularPrice: number, discountPrice: number, currency: Currency, shopId: number,
        shopAddress: string)
    {
        this.name = name;
        this.barcode = barcode;
        this.regularPrice = regularPrice;
        this.discountPrice = discountPrice;
        this.currency = currency;
        this.shopId = shopId;
        this.shopAddress = shopAddress;
    }
}
