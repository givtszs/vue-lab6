export interface Category {
    id: number
    name: string
    image: string
}

export interface CategoryUpsert {
    name: string
    image: string
}

export interface Product {
    id: number
    name: string
    description: string
    price: number
    category: Category
    images: string[]
}

export interface ProductUpsert {
    title: string
    price: number
    description: string
    categoryId: number
    images: string[]
}

export interface User {
    id: number
    email: string
    password: string
    name: string
    role: string
    avatar: string
}

export interface UserCreate {
    email: string
    password: string
    name: string
    avatar: string
}

export interface UserUpdate extends UserCreate {
    role: string
}

export interface LoginResponse {
    access_token: string;
}