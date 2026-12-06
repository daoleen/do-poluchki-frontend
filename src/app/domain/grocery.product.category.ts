export class GroceryProductCategory {
    id: number;
    name: string;
    image: string;


    constructor(id: number, name: string, image: string) {
        this.id = id;
        this.name = name;
        this.image = image;
    }


    static fromJson(json: any): GroceryProductCategory {
        return new GroceryProductCategory(json.id, json.name, json.image);
    }


    static fromJsonArray(jsonArray: any): Array<GroceryProductCategory> {
        const result: Array<GroceryProductCategory> = [];

        for (const record of jsonArray) {
            result.push(GroceryProductCategory.fromJson(record));
        }

        return result;
    }


    get imageUrl(): string {
        if (this.image) {
            return this.image;
        }

        return '/assets/icons/grocery-product-default-icon.svg';
    }
}
