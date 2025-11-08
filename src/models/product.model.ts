import type {Category, Product} from "@/types";
import {BaseModel} from "@/models/base.model";

export class ProductModel extends BaseModel implements Product {
    id: number;
    name: string;
    description: string
    price: number
    category: Category
    images: string[]

    constructor(data: Product) {
        super(data);
        this.init(data);
    }
}
