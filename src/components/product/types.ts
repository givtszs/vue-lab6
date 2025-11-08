import type { Product } from '@/types';

export interface ProductWrapperProps {
    items: Product[];
    loading: boolean;
}

export interface ProductCardProps {
    item: Product;
}
