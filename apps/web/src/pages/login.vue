<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useAuth } from '@/composables/useAuth';

const { login, isLoading } = useAuth();
const router = useRouter();

const email = ref('');
const password = ref('');
const error = ref('');

async function handleLogin() {
  error.value = '';
  try {
    await login(email.value, password.value);
    router.push('/dashboard');
  } catch (e) {
    error.value = e instanceof Error ? e.message : 'Login failed';
  }
}
</script>

<template>
  <div class="mx-auto mt-20 max-w-sm">
    <h1 class="mb-6 text-2xl font-bold text-dark">Login</h1>

    <form class="space-y-4" @submit.prevent="handleLogin">
      <div>
        <label class="mb-1 block text-sm text-gray-600">Email</label>
        <input
          v-model="email"
          type="email"
          required
          class="w-full rounded-lg border px-3 py-2 focus:border-primary focus:outline-none"
        />
      </div>
      <div>
        <label class="mb-1 block text-sm text-gray-600">Password</label>
        <input
          v-model="password"
          type="password"
          required
          class="w-full rounded-lg border px-3 py-2 focus:border-primary focus:outline-none"
        />
      </div>

      <p v-if="error" class="text-sm text-red-500">{{ error }}</p>

      <button
        type="submit"
        :disabled="isLoading"
        class="w-full rounded-lg bg-primary py-2 text-white hover:bg-primary-600 disabled:opacity-50"
      >
        {{ isLoading ? 'Logging in...' : 'Login' }}
      </button>
    </form>
  </div>
</template>
