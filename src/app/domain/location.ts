export class Location {
    latitude: number;   // double
    longitude: number;  // double


    constructor(latitude: number, longitude: number) {
        this.latitude = latitude;
        this.longitude = longitude;
    }


    static fromJson(json: any): Location {
        return new Location(json.latitude, json.longitude);
    }
}
