import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
    selector: 'app-collector-hunter',
    standalone: false,
    styleUrl: './collector-hunter.component.scss',
    templateUrl: './collector-hunter.component.html',
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class CollectorHunterComponent {
  methods = [
    {
      title: 'Фото ценника',
      desc: 'Сфоткай ценник на полке — OCR сам распознает цену и штрихкод',
      icon: 'method-photo.svg',
      reward: 5
    },
    {
      title: 'Скан штрихкода',
      desc: 'Пикни штрихкод у полки и введи цену вручную',
      icon: 'method-scan.svg',
      reward: 3
    },
    {
      title: 'QR-код чека',
      desc: 'Отсканируй QR после покупки — подгрузим все цены сразу',
      icon: 'method-qr.svg',
      reward: 10
    }
  ];

  history = [
    {
      title: 'Чек из Евроопта · пр. Дзержинского',
      meta: 'Сегодня в 09:14 · 8 товаров распознано',
      thumbnail: 'history-check.svg',
      reward: 80
    },
    {
      title: 'Молоко «Савушкин» 3.2%',
      meta: 'Вчера в 18:42 · Гиппо',
      thumbnail: 'history-milk.svg',
      reward: 5
    },
    {
      title: 'Хлеб «Нарочанский»',
      meta: 'Вчера в 18:40 · Копеечка',
      thumbnail: 'history-bread.svg',
      reward: 3
    }
  ];
}
