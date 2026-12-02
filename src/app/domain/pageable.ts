import { HttpParams } from '@angular/common/http';
import { Direction } from '../enums/direction';


export class Pageable {
    /**
     * Page number to retrieve
     * Begins from zero
     */
    page: number;

    /**
     * Page size
     */
    size: number;

    /**
     * Sorting field
     */
    sort: string;

    /**
     * Sorting direction
     */
    direction: Direction;


    constructor(page: number, size: number, sort: string, direction: Direction) {
        this.page = page;
        this.size = size;
        this.sort = sort;
        this.direction = direction;
    }


    createHttpParams(): HttpParams {
        let params = new HttpParams();

        if (this.page) {
            params = params.set('page', this.page.toString());
        }
        if (this.size) {
            params = params.set('size', this.size.toString());
        }
        if (this.sort) {
            params = params.set('sort', this.sort);
        }
        if (this.direction) {
            params = params.set('direction', this.direction.toString().toUpperCase());
        }

        return params;
    }
}
