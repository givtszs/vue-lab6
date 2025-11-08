<script setup lang="ts">
import {onMounted, ref} from "vue";
import type {Product} from "@/types";
import serviceProvider from "@/services";
import ProductWrapper from "@/components/product/ProductWrapper.vue";

const props = defineProps<{categoryId: number|null}>()

const products = ref<Product[]>([]);
const loading = ref<boolean>(false);

const fetchProducts = async () => {
    try {
        loading.value = true;

        products.value = await serviceProvider.getProductsService().get({limit: 12, offset: 0, categoryId: props.categoryId});
    } catch (e) {
        console.error(e);
    } finally {
        loading.value = false;
    }
};

onMounted(() => {
    fetchProducts();
})
</script>

<template>
    <main class="flex flex-col mx-auto min-h-screen">
        <h1 class="text-center font-semibold p-8">Our Products</h1>
        <div class="flex-1 px-8 py-6 box-border">
            <ProductWrapper :items="products" :loading="loading"/>
        </div>
    </main>
</template>
