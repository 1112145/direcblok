<script setup lang="ts">
import { ref } from 'vue';
import { useRoute } from 'vue-router';

const route = useRoute();
const siteId = ref(route.params.siteId as string);
</script>

<template>
  <div class="flex h-[calc(100vh-57px)]">
    <!-- Sidebar -->
    <aside class="w-64 border-r bg-white p-4">
      <h2 class="mb-4 text-sm font-semibold uppercase text-gray-400">Pages</h2>
      <p class="text-sm text-gray-500">Site editor coming soon</p>
      <p class="mt-2 text-xs text-gray-400">Site ID: {{ siteId }}</p>
    </aside>

    <!-- Canvas -->
    <div class="flex-1 bg-gray-100 p-8">
      <div class="mx-auto max-w-4xl rounded-lg bg-white p-8 shadow-sm">
        <p class="text-center text-gray-400">Select a page to start editing</p>
      </div>
    </div>
  </div>
</template>
