<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useApi } from '@/composables/useApi';
import type { Site } from '@direcblok/types';

const { getMySites } = useApi();
const sites = ref<Site[]>([]);
const loading = ref(true);

onMounted(async () => {
  try {
    const res = await getMySites();
    sites.value = res.data;
  } finally {
    loading.value = false;
  }
});
</script>

<template>
  <div class="mx-auto max-w-7xl px-4 py-8">
    <div class="mb-6 flex items-center justify-between">
      <h1 class="text-2xl font-bold text-dark">My Sites</h1>
      <button class="rounded-lg bg-primary px-4 py-2 text-sm text-white hover:bg-primary-600">
        New Site
      </button>
    </div>

    <div v-if="loading" class="text-gray-500">Loading...</div>

    <div v-else-if="!sites.length" class="rounded-lg border-2 border-dashed p-12 text-center">
      <p class="text-gray-500">No sites yet. Create your first site to get started.</p>
    </div>

    <div v-else class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <RouterLink
        v-for="site in sites"
        :key="site.id"
        :to="`/editor/${site.id}`"
        class="rounded-lg border bg-white p-4 shadow-sm hover:shadow-md"
      >
        <h3 class="font-semibold text-dark">{{ site.name }}</h3>
        <p class="mt-1 text-sm text-gray-500">{{ site.slug }}</p>
        <span
          class="mt-2 inline-block rounded-full px-2 py-0.5 text-xs"
          :class="{
            'bg-green-100 text-green-700': site.status === 'published',
            'bg-yellow-100 text-yellow-700': site.status === 'draft',
          }"
        >
          {{ site.status }}
        </span>
      </RouterLink>
    </div>
  </div>
</template>
