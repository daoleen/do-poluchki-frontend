export class RewardLevel {
    id: number;
    name: string;
    score: number;
    image: string;


    constructor(id: number, name: string, score: number, image: string) {
        this.id = id;
        this.name = name;
        this.score = score;
        this.image = image;
    }


    static fromJson(json: any): RewardLevel {
        return new RewardLevel(json.id, json.name, json.score, json.image);
    }


    static fromJsonArray(jsonArray: any): Array<RewardLevel> {
        const result: Array<RewardLevel> = [];

        for (const record of jsonArray) {
            result.push(RewardLevel.fromJson(record));
        }

        return result;
    }
}
