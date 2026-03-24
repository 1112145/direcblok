<script setup lang="ts">
import Navigation from '@/components/Navigation.vue';
</script>

<template>
  <div class="min-h-screen bg-surface">
    <Navigation />
    <main>
      <RouterView />
    </main>
  </div>
</template>
