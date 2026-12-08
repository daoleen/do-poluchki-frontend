import { Shop } from './shop';


export class ShopDivision {
    id: number;
    shop: Shop;
    address: string;
    workingHours: string;


    constructor(id: number, shop: Shop, address: string, workingHours: string) {
        this.id = id;
        this.shop = shop;
        this.address = address;
        this.workingHours = workingHours;
    }


    static fromJson(json: any): ShopDivision {
        const shop: Shop = Shop.fromJson(json.shop);
        return new ShopDivision(json.id, shop, json.address, json.workingHours);
    }
}
