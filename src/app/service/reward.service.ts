import { Service } from '@angular/core';
import { Observable, of } from 'rxjs';
import { PriceCollectMethod } from '../domain/price.collect.method';
import { PriceCollectMethodType } from '../enums/price.collect.method.type';
import { Pageable } from '../domain/pageable';
import { Slice } from '../domain/slice';
import { PriceCollectorReward } from '../domain/price.collector.reward';
import { ShopDivision } from '../domain/shop.division';
import { Shop } from '../domain/shop';
import { GroceryProduct } from '../domain/grocery.product';
import { ProductUnit } from '../enums/product.unit';
import { Sort } from '../domain/sort';
import { RewardLevel } from '../domain/reward.level';
import { UserRewardLevel } from '../domain/user.reward.level';
import { ShopService } from './shop.service';


@Service()
export class RewardService {

    getUserLevel(): Observable<UserRewardLevel> {
        // TODO: not implemeted
        const level = new RewardLevel(1, 'Бомж', 0, '/assets/avatar_newbie.png');
        const nextLevel = new RewardLevel(2, 'Нищий', 20, '/assets/images/collector/level-medal.svg');
        return of(new UserRewardLevel(1, 9, level, nextLevel));
    }


    getLevels(): Observable<Array<RewardLevel>> {
        // TODO: not implemented
        const levels: Array<RewardLevel> = [
            new RewardLevel(1, 'Бомж', 0, '/assets/avatar_newbie.png'),
            new RewardLevel(2, 'Нищий', 20, '/assets/images/collector/level-medal.svg'),
            new RewardLevel(3, 'Бродяга', 50, '/assets/images/collector/level-medal.svg'),
            new RewardLevel(4, 'Брокер', 500, '/assets/images/collector/level-medal.svg'),
            new RewardLevel(5, 'Легенда', 1000, '/assets/images/collector/level-medal.svg')
        ];

        return of(levels);
    }

    getMethods(): Observable<Array<PriceCollectMethod>> {
        // TODO: not implemented
        const methods: Array<PriceCollectMethod> = [
            new PriceCollectMethod('Фото ценника', 'Сфоткай ценник на полке — OCR сам распознает цену и штрихкод', PriceCollectMethodType.PHOTO_PRICE_TAG, '/assets/images/collector/method-photo.svg', 7),
            new PriceCollectMethod('Скан штрихкода', 'Пикни штрихкод у полки и введи цену вручную', PriceCollectMethodType.SCAN_BARECODE, '/assets/images/collector/method-scan.svg', 3),
            new PriceCollectMethod('QR-код чека', 'Отсканируй QR после покупки — подгрузим все цены сразу', PriceCollectMethodType.SCAN_CHECK_QR, '/assets/images/collector/method-qr.svg', 5),
            new PriceCollectMethod('Фото чека', 'Сфоткай свой чек и мы распознаем ваши цены', PriceCollectMethodType.PHOTO_CHECK, '/assets/images/collector/history-check.svg', 10)
        ];

        return of(methods);
    }


    getRecentRewards(pageable: Pageable): Observable<Slice<PriceCollectorReward>> {
        const content: Array<PriceCollectorReward> = [
            new PriceCollectorReward(
                PriceCollectMethodType.PHOTO_CHECK,
                new ShopDivision(1, new Shop(1, 'Евроопт', 'evroopt.svg'), 'пр. Дзержинского 21Б', '07:00–23:00'),
                null, 8, '/assets/images/collector/history-check.svg', 6,
                new Date(new Date().getTime() - 5 * 3600 * 1000)
            ),
            new PriceCollectorReward(
                PriceCollectMethodType.PHOTO_PRICE_TAG,
                new ShopDivision(1, new Shop(1, 'Гиппо', 'evroopt.svg'), 'Уручье 17', '07:00–22:00'),
                new GroceryProduct(2, 123213213123, 'Молоко «Савушкин» 3.2%', ShopService.AVAILABLE_PRODUCT_CATEGORIES[0], '', '', ProductUnit.MILLILITER, 1000, '', new Date()),
                1, '/assets/images/collector/history-milk.svg', 7,
                new Date(new Date().getTime() - 17 * 3600 * 1000)
            ),
            new PriceCollectorReward(
                PriceCollectMethodType.PHOTO_PRICE_TAG,
                new ShopDivision(1, new Shop(1, 'Копеечка', 'evroopt.svg'), 'Уручье 17', '09:00–11:00'),
                new GroceryProduct(2, 123213213123, 'Хлеб «Нарочанский»', ShopService.AVAILABLE_PRODUCT_CATEGORIES[3], '', '', ProductUnit.MILLILITER, 1000, '', new Date()),
                1, '/assets/images/collector/history-bread.svg', 4,
                new Date(new Date().getTime() - 57 * 3600 * 1000)
            )
        ];

        const slice = new Slice(content, pageable.size, pageable.page, true, new Sort(pageable.sort, pageable.direction));
        return of(slice);
    }

}
