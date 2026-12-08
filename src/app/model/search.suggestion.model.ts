import { GroceryProduct } from '../domain/grocery.product';


export class SearchSuggestionNamePartModel {
    text: string;
    highlighted: boolean;


    constructor(text: string, highlighted: boolean) {
        this.text = text;
        this.highlighted = highlighted;
    }
}


export class SearchSuggestionModel {
    product: GroceryProduct;
    nameParts: Array<SearchSuggestionNamePartModel>;


    constructor(product: GroceryProduct, nameParts: Array<SearchSuggestionNamePartModel>) {
        this.product = product;
        this.nameParts = nameParts;
    }
}