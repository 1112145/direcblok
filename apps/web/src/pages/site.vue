<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import { useApi } from '@/composables/useApi';
import type { Site } from '@direcblok/types';

const route = useRoute();
const { getSite } = useApi();
const site = ref<Site | null>(null);
const loading = ref(true);

onMounted(async () => {
  try {
    const res = await getSite(route.params.slug as string);
    site.value = res.data;
  } finally {
    loading.value = false;
  }
});
</script>

<template>
  <div class="mx-auto max-w-7xl px-4 py-8">
    <div v-if="loading" class="text-gray-500">Loading...</div>
    <div v-else-if="site">
      <h1 class="text-3xl font-bold text-dark">{{ site.name }}</h1>
      <p v-if="site.meta_description" class="mt-2 text-gray-500">{{ site.meta_description }}</p>
    </div>
    <div v-else class="text-gray-500">Site not found</div>
  </div>
</template>
