<script setup lang="ts">
import type {ProductCardProps} from "@/components/product/types";
import {RouterLink} from "vue-router";

defineProps<ProductCardProps>();
</script>

<template>
  <RouterLink
      :to="{ name: 'products.show', params: { id: item.id }}"
      class="flex flex-col bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg hover:cursor-pointer transition-shadow duration-300"
  >
    <img :src="item.images[0]" :alt="item.title" class="w-full h-48 object-cover"/>
    <div class="h-full p-4 flex flex-col gap-1">
      <h3 class="text-lg font-semibold mb-2">{{ item.title }}</h3>
      <div class="flex-1">
        <p class="text-gray-600 text-sm mb-2 line-clamp-2">{{ item.description }}</p>
      </div>
      <div class="flex justify-between items-center">
        <span class="px-2 py-0.5 bg-blue-400 rounded-full text-sm text-white">{{ item.category.name }}</span>
        <span class="text-xl font-bold text-green-600">${{ item.price }}</span>
      </div>
    </div>
  </RouterLink>
</template>
