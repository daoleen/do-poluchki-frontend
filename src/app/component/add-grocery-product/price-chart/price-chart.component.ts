import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { PriceTrend } from '../../../enums/price.trend';
import { ChartPoint } from '../../../model/chart.point';


const CHART_WIDTH = 300;
const CHART_HEIGHT = 60;
const CHART_PADDING = 4;


/**
 * SVG-график динамики цены продукта
 */
@Component({
    selector: 'app-price-chart',
    templateUrl: './price-chart.component.html',
    styleUrl: './price-chart.component.scss',
    standalone: false,
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PriceChartComponent {

    @Input()
    priceHistory: Array<number> = [];

    @Input()
    minPrice: number = 0;

    @Input()
    maxPrice: number = 0;

    @Input()
    trend: PriceTrend = PriceTrend.FLET;


    get linePath(): string {
        return this.buildPoints()
            .map((point: ChartPoint, index: number) => `${index === 0 ? 'M' : 'L'}${point.x.toFixed(1)},${point.y.toFixed(1)}`)
            .join(' ');
    }


    get areaPath(): string {
        const points: Array<ChartPoint> = this.buildPoints();
        if (points.length === 0) {
            return '';
        }

        const first: ChartPoint = points[0];
        const last: ChartPoint = points[points.length - 1];

        return `${this.linePath} L${last.x.toFixed(1)},${CHART_HEIGHT} L${first.x.toFixed(1)},${CHART_HEIGHT} Z`;
    }


    get lastPoint(): ChartPoint {
        const points: Array<ChartPoint> = this.buildPoints();
        return points.length > 0 ? points[points.length - 1] : { x: 0, y: 0 };
    }


    private buildPoints(): Array<ChartPoint> {
        const history: Array<number> = this.priceHistory;
        if (!history || history.length < 2) {
            return [];
        }

        const range: number = (this.maxPrice - this.minPrice) || 1;

        return history.map((value: number, index: number) => {
            const x: number = CHART_PADDING + (index / (history.length - 1)) * (CHART_WIDTH - CHART_PADDING * 2);
            const y: number = CHART_HEIGHT - CHART_PADDING - ((value - this.minPrice) / range) * (CHART_HEIGHT - CHART_PADDING * 2);
            return { x, y };
        });
    }
}
