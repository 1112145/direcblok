<script setup lang="ts">
import type { Site } from '@direcblok/types';

defineProps<{
  site: Site;
}>();
</script>

<template>
  <div class="site-preview">
    <h3>{{ site.name }}</h3>
    <span>{{ site.status }}</span>
    <p v-if="site.meta_description">{{ site.meta_description }}</p>
  </div>
</template>
