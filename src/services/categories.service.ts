import type {AxiosInstance} from "axios";
import type {Category, CategoryUpsert} from "@/types";
import type {Createable, Deleteable, Readable, Updateable} from "@/services/types";
import {CategoryModel} from "@/models/category.model";

export class CategoriesService implements Readable<Category>, Createable<Category>, Updateable<Category>, Deleteable<Number> {

    constructor(public httpClient: AxiosInstance) {
    }

    /**
     * Get categories
     * @param params
     */
    async get(params: any): Promise<Category[]> {
        const response = await this.httpClient.get<Category[]>('/categories', {params});

        return response.data.map((category) => new CategoryModel(category));
    }

    /**
     * Get category by id
     * @param id
     */
    async getById(id: number): Promise<Category> {
        const response = await this.httpClient.get<Category>(`/categories/${id}`);

        return new CategoryModel(response.data);
    }

    /**
     * Create category
     * @param data
     */
    async create(data: CategoryUpsert): Promise<Category> {
        const response = await this.httpClient.post<CategoryUpsert>('/categories', data);

        return new CategoryModel(response.data);
    }

    /**
     * Update category by id
     * @param id
     * @param data
     */
    async update(id: number, data: CategoryUpsert): Promise<Category> {
        const response = await this.httpClient.put<CategoryUpsert>(`/categories/${id}`, data);

        return new CategoryModel(response.data);
    }

    /**
     * Delete category by id
     * @param id
     */
    async delete(id: number): Promise<Number> {
        const response = await this.httpClient.delete<Category>(`/categories/${id}`);

        return response.status;
    }
}
