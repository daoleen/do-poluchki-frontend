export class Sort {
    field: string;
    direction: string;


    constructor(field: string, direction: string) {
        this.field = field;
        this.direction = direction;
    }


    static fromJson(json: any): Sort {
        return new Sort(json.field, json.direction);
    }
}
