export class ProductPriceCommand {
    name: string;
    price: number;
    barcode: number;


    constructor(name: string, price: number, barcode: number) {
        this.name = name;
        this.price = price;
        this.barcode = barcode;
    }
}
