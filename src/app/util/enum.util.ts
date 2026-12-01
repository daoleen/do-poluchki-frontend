export class EnumUtil {

    static getEnumValues<T extends Record<string, string>>(enumObj: T): Array<T[keyof T]> {
        return Object.keys(enumObj)
            .filter(key => isNaN(Number(key))) // Отсекаем числовые ключи (обратный маппинг TS)
            .map(key => enumObj[key]) as Array<T[keyof T]>;
    }

    static toEnumValue<T extends Record<string, string>>(enumObj: T, value: string): T[keyof T] {
        return enumObj[value as keyof T];
    }

}
