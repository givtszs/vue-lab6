import type {AxiosInstance} from "axios";
import type {User, UserUpdate, UserCreate} from "@/types";
import type {Createable, Deleteable, Readable, Updateable} from "@/services/types";
import {UserModel} from "@/models/product.model";

export class UsersService implements Readable<User>, Createable<User>, Updateable<User>, Deleteable<Number> {

    constructor(public httpClient: AxiosInstance) {
    }

    /**
     * Get users
     * @param params
     */
    async get(params: any): Promise<User[]> {
        const response = await this.httpClient.get<User[]>('/users', {params});

        return response.data.map((user) => new UserModel(user));
    }

    /**
     * Get user by id
     * @param id
     */
    async getById(id: number): Promise<User> {
        const response = await this.httpClient.get<User>(`/users/${id}`);

        return new UserModel(response.data);
    }

    /**
     * Create user
     * @param data
     */
    async create(data: UserCreate): Promise<User> {
        const response = await this.httpClient.post<UserCreate>('/users', data);

        return new UserModel(response.data);
    }

    /**
     * Update user by id
     * @param id
     * @param data
     */
    async update(id: number, data: UserUpdate): Promise<User> {
        const response = await this.httpClient.put<UserUpdate>(`/users/${id}`, data);

        return new UserModel(response.data);
    }

    /**
     * Delete user by id
     * @param id
     */
    async delete(id: number): Promise<Number> {
        const response = await this.httpClient.delete<User>(`/users/${id}`);

        return response.status;
    }
}
