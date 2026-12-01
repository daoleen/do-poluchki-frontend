import { Pipe, PipeTransform } from '@angular/core';
import { Month } from '../enums/month';


export type RussianCase =
    | 'nominative'    // именительный (кто? что? — январь)
    | 'genitive'      // родительный (кого? чего? — января)
    | 'dative'        // дательный (кому? чему? — январю)
    | 'accusative'    // винительный (кого? что? — январь)
    | 'instrumental'  // творительный (кем? чем? — январём)
    | 'prepositional';// предложный (о чём? в чём? — январе)

const MONTH_DECLENSIONS: Record<Month, Record<RussianCase, string>> = {
    [Month.JANUARY]: {
        nominative: 'январь',
        genitive: 'января',
        dative: 'январю',
        accusative: 'январь',
        instrumental: 'январём',
        prepositional: 'январе'
    },
    [Month.FEBRUARY]: {
        nominative: 'февраль',
        genitive: 'февраля',
        dative: 'февралю',
        accusative: 'февраль',
        instrumental: 'февралём',
        prepositional: 'феврале'
    },
    [Month.MARCH]: {
        nominative: 'март',
        genitive: 'марта',
        dative: 'марту',
        accusative: 'март',
        instrumental: 'мартом',
        prepositional: 'марте'
    },
    [Month.APRIL]: {
        nominative: 'апрель',
        genitive: 'апреля',
        dative: 'апрелю',
        accusative: 'апрель',
        instrumental: 'апрелем',
        prepositional: 'апреле'
    },
    [Month.MAY]: {
        nominative: 'май',
        genitive: 'мая',
        dative: 'маю',
        accusative: 'май',
        instrumental: 'маем',
        prepositional: 'мае'
    },
    [Month.JUNE]: {
        nominative: 'июнь',
        genitive: 'июня',
        dative: 'июню',
        accusative: 'июнь',
        instrumental: 'июнем',
        prepositional: 'июне'
    },
    [Month.JULY]: {
        nominative: 'июль',
        genitive: 'июля',
        dative: 'июлю',
        accusative: 'июль',
        instrumental: 'июлем',
        prepositional: 'июле'
    },
    [Month.AUGUST]: {
        nominative: 'август',
        genitive: 'августа',
        dative: 'августу',
        accusative: 'август',
        instrumental: 'августом',
        prepositional: 'августе'
    },
    [Month.SEPTEMBER]: {
        nominative: 'сентябрь',
        genitive: 'сентября',
        dative: 'сентябрю',
        accusative: 'сентябрь',
        instrumental: 'сентябрём',
        prepositional: 'сентябре'
    },
    [Month.OCTOBER]: {
        nominative: 'октябрь',
        genitive: 'октября',
        dative: 'октябрю',
        accusative: 'октябрь',
        instrumental: 'октябрём',
        prepositional: 'октябре'
    },
    [Month.NOVEMBER]: {
        nominative: 'ноябрь',
        genitive: 'ноября',
        dative: 'ноябрю',
        accusative: 'ноябрь',
        instrumental: 'ноябрём',
        prepositional: 'ноябре'
    },
    [Month.DECEMBER]: {
        nominative: 'декабрь',
        genitive: 'декабря',
        dative: 'декабрю',
        accusative: 'декабрь',
        instrumental: 'декабрём',
        prepositional: 'декабре'
    }
};


@Pipe({
    name: 'month',
    standalone: false,
})
export class MonthPipe implements PipeTransform {
    transform(value: Month | null | undefined, monthCase: RussianCase = 'nominative'): string {
        if (!value) {
            return '';
        }
        return MONTH_DECLENSIONS[value]?.[monthCase] ?? '';
    }
}
