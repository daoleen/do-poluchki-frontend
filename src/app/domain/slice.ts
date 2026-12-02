import { Sort } from './sort';


export class Slice<T> {
    /**
     * Returns the slice content as List.
     */
    content: Array<T>;

    /**
     * Slice size.
     */
    sliceSize: number;

    /**
     * Returns the number of the current Slice. Is always non-negative.
     */
    sliceNumber: number;

    /**
     * Indicates is there is has a next slice page.
     */
    _hasNext: boolean;

    /**
     * Sort options
     */
    sort: Sort;


    constructor(content: Array<T>, sliceSize: number, sliceNumber: number, hasNext: boolean, sort: Sort) {
        this.content = content;
        this.sliceSize = sliceSize;
        this.sliceNumber = sliceNumber;
        this._hasNext = hasNext;
        this.sort = sort;
    }


    isEmpty(): boolean {
        return !this.content || this.content.length === 0;
    }


    hasContent(): boolean {
        return !this.isEmpty();
    }


    isFirst(): boolean {
        return !this.hasPrevious();
    }


    hasPrevious(): boolean {
        return (this.sliceNumber > 0);
    }


    isLast(): boolean {
        return !this.hasNext();
    }


    hasNext(): boolean {
        return this._hasNext;
    }


    static createEmpty<T>(): Slice<T> {
        return new Slice<T>(new Array<T>(), 10, 0, false, new Sort("field", "ASC"));
    }


    static fromJson<T>(json: any, content: Array<T>) {
        return new Slice(content, json.sliceSize, json.sliceNumber, json.hasNext, Sort.fromJson(json.sort));
    }
}
