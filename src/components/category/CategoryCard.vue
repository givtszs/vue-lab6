<script setup lang="ts">
import type {CategoryCartProps} from "@/components/category/types";
import placeholderImage from "@/assets/placeholder.png";
withDefaults(defineProps<CategoryCartProps>(), {
    item: null
});


</script>

<template>
    <div class="bg-white shadow-md rounded-lg p-4">
        <router-link :to="{ name: 'products', query: { categoryId: item.id } }">
            <figure>
                <img
                    :id="`image-category-${item.id}`"
                    class="aspect-square w-full"
                    :src="item.image"
                    :alt="item.name"
                    @error="$event.target.src = placeholderImage"
                />
                <figcaption class="font-semibold text-center py-2">{{ item.name }}</figcaption>
            </figure>
        </router-link>
    </div>
</template>

<style scoped>

</style>
