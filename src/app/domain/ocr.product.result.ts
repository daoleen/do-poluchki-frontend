import { Currency } from '../enums/currency';
import { OcrRecognitionMode } from '../enums/ocr.recognition.mode';
import { ShopDivision } from './shop.division';


export class OcrProductResult {
    static readonly HIGH_CONFIDENCE: number = 90;
    static readonly MIDDLE_CONFIDENCE: number = 50;

    name: string;
    barcode: number;
    regularPrice: number;
    discountPrice: number;
    currency: Currency;
    shopDivision: ShopDivision;
    nameConfidence: number;
    barcodeConfidence: number;
    regularPriceConfidence: number;
    discountPriceConfidence: number;
    shopDivisionConfidence: number;
    totalConfidence: number;


    constructor(name: string, barcode: number, regularPrice: number, discountPrice: number, currency: Currency, shopDivision: ShopDivision,
        nameConfidence: number, barcodeConfidence: number, regularPriceConfidence: number, discountPriceConfidence: number,
        shopDivisionConfedence: number, totalConfidence: number)
    {
        this.name = name;
        this.barcode = barcode;
        this.regularPrice = regularPrice;
        this.discountPrice = discountPrice;
        this.currency = currency;
        this.shopDivision = shopDivision;
        this.nameConfidence = nameConfidence;
        this.barcodeConfidence = barcodeConfidence;
        this.regularPriceConfidence = regularPriceConfidence;
        this.discountPriceConfidence = discountPriceConfidence;
        this.shopDivisionConfidence = shopDivisionConfedence;
        this.totalConfidence = totalConfidence;
    }


    get ocrRecognitionMode(): OcrRecognitionMode {
        if (this.totalConfidence >= OcrProductResult.HIGH_CONFIDENCE) {
            return OcrRecognitionMode.SUCCESS;
        }

        if (this.totalConfidence >= OcrProductResult.MIDDLE_CONFIDENCE) {
            return OcrRecognitionMode.PARTIAL;
        }

        return OcrRecognitionMode.MANUAL;
    }
}
