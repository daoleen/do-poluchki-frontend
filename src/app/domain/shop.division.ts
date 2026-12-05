import { Shop } from './shop';


export class ShopDivision {
    id: number;
    shop: Shop;
    address: string;


    constructor(id: number, shop: Shop, address: string) {
        this.id = id;
        this.shop = shop;
        this.address = address;
    }


    static fromJson(json: any): ShopDivision {
        const shop: Shop = Shop.fromJson(json.shop);
        return new ShopDivision(json.id, shop, json.address);
    }
}
