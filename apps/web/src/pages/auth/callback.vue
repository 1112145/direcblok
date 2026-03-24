<script setup lang="ts">
import { onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { useAuth } from '@/composables/useAuth';

const router = useRouter();
const { fetchCurrentUser } = useAuth();

onMounted(async () => {
  await fetchCurrentUser();
  router.push('/dashboard');
});
</script>

<template>
  <div class="flex min-h-[50vh] items-center justify-center">
    <p class="text-gray-500">Authenticating...</p>
  </div>
</template>
