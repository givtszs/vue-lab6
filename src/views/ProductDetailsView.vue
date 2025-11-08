<script setup lang="ts">
import {onMounted, ref} from 'vue';
import type {Product} from '@/types';
import serviceProvider from '@/services';
import ProductDetailsSkeleton from '@/components/product/ProductDetailsSkeleton.vue';

const props = defineProps<{id: number}>();

const product = ref<Product | null>(null);
const loading = ref<boolean>(true);
const error = ref<string | null>(null);

const fetchProduct = async () => {
  const productId = Number(props.id);

  if (!productId) {
    error.value = 'Invalid product ID';
    loading.value = false;
    return;
  }

  try {
    loading.value = true;
    error.value = null;
    product.value = await serviceProvider.getProductsService().getById(productId);
  } catch (e) {
    error.value = e instanceof Error ? e.message : 'Failed to load product';
    console.error(e);
  } finally {
    loading.value = false;
  }
};

onMounted(() => {
  fetchProduct();
});
</script>

<template>
  <main class="container mx-auto px-4 py-8">
    <template v-if="error">
      <div class="text-center text-red-600 p-4 rounded-lg bg-red-50">
        {{ error }}
      </div>
    </template>

    <template v-else-if="loading">
      <ProductDetailsSkeleton />
    </template>

    <template v-else-if="product">
      <div class="flex flex-col md:flex-row gap-8">
        <!-- Product Image -->
        <div class="w-full md:w-1/2">
          <img
            :src="product.images[0]"
            :alt="product.title"
            class="w-full rounded-lg shadow-lg object-cover aspect-square"
          />

          <!-- Additional Images -->
          <div v-if="product.images.length > 1" class="grid grid-cols-4 gap-2 mt-4">
            <img
              v-for="(image, index) in product.images.slice(1)"
              :key="index"
              :src="image"
              :alt="`${product.title} - image ${index + 2}`"
              class="w-full aspect-square object-cover rounded-md cursor-pointer hover:opacity-75 transition-opacity"
            />
          </div>
        </div>

        <!-- Product Details -->
        <div class="w-full md:w-1/2 space-y-6">
          <h1 class="text-3xl font-bold text-gray-900">
            {{ product.title }}
          </h1>

          <div class="text-4xl font-bold text-green-600">
            ${{ product.price }}
          </div>

          <div class="flex items-center">
            <span class="text-gray-600">Category:</span>
            <span class="ml-2 inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
              {{ product.category.name }}
            </span>
          </div>

          <p class="text-gray-700 text-lg leading-relaxed">
            {{ product.description }}
          </p>
        </div>
      </div>
    </template>
  </main>
</template>

<style scoped>
.container {
  max-width: 1280px;
}
</style>