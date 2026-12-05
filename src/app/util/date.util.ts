import { Month } from '../enums/month';
import { EnumUtil } from './enum.util';

export class DateUtil {

    public static getMonthOfDate(date: Date): Month {
        const monthIndex: number = date.getMonth();
        const months: Array<Month> = EnumUtil.getEnumValues(Month);
        return months[monthIndex];
    }

}
