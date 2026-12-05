export class OcrProductResult {
    name: string;
    price: number;
    barcode: number;
    priceConfidence: number;
    barcodeConfidence: number;


    constructor(name: string, price: number, barcode: number, priceConfidence: number, barcodeConfidence: number) {
        this.name = name;
        this.price = price;
        this.barcode = barcode;
        this.priceConfidence = priceConfidence;
        this.barcodeConfidence = barcodeConfidence;
    }


    static fromJson(json: any): OcrProductResult {
        return new OcrProductResult(json.name, json.price, json.barcode, json.priceConfidence, json.barcodeConfidence);
    }
}
