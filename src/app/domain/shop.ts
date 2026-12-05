export class Shop {
    id: number;
    name: string;
    logo: string;


    constructor(id: number, name: string, logo: string) {
        this.id = id;
        this.name = name;
        this.logo = logo;
    }


    static fromJson(json: any): Shop {
        return new Shop(json.id, json.name, json.logo);
    }
}
