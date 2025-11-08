import type {AxiosInstance} from "axios";
import type {Product, ProductUpsert} from "@/types";
import type {Createable, Deleteable, Readable, Updateable} from "@/services/types";
import {ProductModel} from "@/models/product.model";

export class ProductsService implements Readable<Product>, Createable<Product>, Updateable<Product>, Deleteable<Number> {

    constructor(public httpClient: AxiosInstance) {
    }

    /**
     * Get products
     * @param params
     */
    async get(params: any): Promise<Product[]> {
        let url = '/products';

        if (params.categoryId) {
            url = '/categories/' + params.categoryId + '/products';
        }

        const response = await this.httpClient.get<Product[]>(url, {params});

        return response.data.map((product) => new ProductModel(product));
    }

    /**
     * Get product by id
     * @param id
     */
    async getById(id: number): Promise<Product> {
        const response = await this.httpClient.get<Product>(`/products/${id}`);

        return new ProductModel(response.data);
    }

    /**
     * Create product
     * @param data
     */
    async create(data: ProductUpsert): Promise<Product> {
        const response = await this.httpClient.post<ProductUpsert>('/products', data);

        return new ProductModel(response.data);
    }

    /**
     * Update product by id
     * @param id
     * @param data
     */
    async update(id: number, data: ProductUpsert): Promise<Product> {
        const response = await this.httpClient.put<ProductUpsert>(`/products/${id}`, data);

        return new ProductModel(response.data);
    }

    /**
     * Delete product by id
     * @param id
     */
    async delete(id: number): Promise<Number> {
        const response = await this.httpClient.delete<Product>(`/products/${id}`);

        return response.status;
    }
}
