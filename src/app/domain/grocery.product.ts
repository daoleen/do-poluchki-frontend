import { ProductUnit } from '../enums/product.unit';
import { EnumUtil } from '../util/enum.util';
import { GroceryProductCategory } from './grocery.product.category';

/**
 * Продукт из обычного продовольственного
 */
export class GroceryProduct {
    id: number;
    barcode: number;    // штрихкод
    name: string;
    category: GroceryProductCategory;
    photo: string;
    subtitle: string;
    unit: ProductUnit;
    unitCount: number;
    manufacturer: string;
    createdDate: Date;


    constructor(id: number, barcode: number, name: string, category: GroceryProductCategory, photo: string, subtitle: string,
        unit: ProductUnit, unitCount: number, manufacturer: string, createdDate: Date)
    {
        this.id = id;
        this.barcode = barcode;
        this.name = name;
        this.category = category;
        this.photo = photo;
        this.subtitle = subtitle;
        this.unit = unit;
        this.unitCount = unitCount;
        this.manufacturer = manufacturer;
        this.createdDate = createdDate;
    }


    static fromJson(json: any): GroceryProduct {
        return new GroceryProduct(json.id, json.barcode, json.name, GroceryProductCategory.fromJson(json.category), json.photo,
            json.subtitle, EnumUtil.toEnumValue(ProductUnit, json.unit), json.unitCount, json.manufacturer, new Date(json.createdDate));
    }


    static fromJsonArray(jsonArray: any): Array<GroceryProduct> {
        const result: Array<GroceryProduct> = [];

        for (const record of jsonArray) {
            result.push(GroceryProduct.fromJson(record));
        }

        return result;
    }


    get photoLink(): string {
        return (this.photo) ? this.photo : '/assets/icons/grocery-product-default-icon.svg';
    }
}
