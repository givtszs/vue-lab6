<template>
  <div class="animate-pulse">
    <div class="flex flex-col md:flex-row gap-8">
      <!-- Image skeleton -->
      <div class="w-full md:w-1/2">
        <div class="bg-gray-200 rounded-lg w-full aspect-square"></div>
      </div>

      <!-- Content skeleton -->
      <div class="w-full md:w-1/2 space-y-4">
        <!-- Title -->
        <div class="h-8 bg-gray-200 rounded w-3/4"></div>

        <!-- Price -->
        <div class="h-10 bg-gray-200 rounded w-1/4"></div>

        <!-- Category -->
        <div class="h-6 bg-gray-200 rounded w-1/3"></div>

        <!-- Description -->
        <div class="space-y-2">
          <div class="h-4 bg-gray-200 rounded w-full"></div>
          <div class="h-4 bg-gray-200 rounded w-5/6"></div>
          <div class="h-4 bg-gray-200 rounded w-4/6"></div>
        </div>
      </div>
    </div>
  </div>
</template>

