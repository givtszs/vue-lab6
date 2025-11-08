<script setup lang="ts">

import {onMounted, ref} from "vue";
import type {Category} from "@/types";
import serviceProvider from "@/services";
import CategoryWrapper from "@/components/category/CategoryWrapper.vue";

const categories = ref<Category[]>([]);
const loading = ref<boolean>(false);
const fetchCategories = async () => {
    try {
        loading.value = true;
        categories.value = await serviceProvider.getCategoriesService().get({limit: 8, offset: 0});
    } catch (e) {
        console.error(e);
    } finally {
        loading.value = false;
    }
};
onMounted(() => {
    fetchCategories();
})
</script>

<template>
    <main class="flex flex-col mx-auto min-h-screen">
        <h1 class="text-center font-semibold p-8"> My Shop Products Categories </h1>
      <div class="flex-1 px-8 py-6 box-border">
        <CategoryWrapper :items ="categories" :loading="loading" />
      </div>
    </main>
</template>
