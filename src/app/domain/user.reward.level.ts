import { RewardLevel } from './reward.level';
import { formatNumber } from '@angular/common';


export class UserRewardLevel {
    userId: number;
    score: number;
    level: RewardLevel;
    nextLevel: RewardLevel;


    constructor(userId: number, score: number, level: RewardLevel, nextLevel: RewardLevel) {
        this.userId = userId;
        this.score = score;
        this.level = level;
        this.nextLevel = nextLevel;
    }


    static fromJson(json: any): UserRewardLevel {
        const level: RewardLevel = RewardLevel.fromJson(json.level);
        const nextLevel: RewardLevel = (json.nextLevel) ? RewardLevel.fromJson(json.nextLevel) : null;
        return new UserRewardLevel(json.userId, json.score, level, nextLevel);
    }


    get progress(): number {
        if (!this.nextLevel) {
            return 100;
        }

        return this.score / this.nextLevel.score * 100;
    }
}
