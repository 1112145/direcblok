<script setup lang="ts">
import { useAuth } from '@/composables/useAuth';

const { isAuthenticated, currentUser, logout } = useAuth();
</script>

<template>
  <nav class="border-b border-gray-200 bg-white">
    <div class="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
      <RouterLink to="/" class="text-xl font-bold text-primary">DirecBlok</RouterLink>

      <div class="flex items-center gap-4">
        <template v-if="isAuthenticated">
          <RouterLink to="/dashboard" class="text-sm text-gray-600 hover:text-primary">
            Dashboard
          </RouterLink>
          <span class="text-sm text-gray-500">{{ currentUser?.email }}</span>
          <button class="text-sm text-gray-500 hover:text-red-500" @click="logout">Logout</button>
        </template>
        <template v-else>
          <RouterLink to="/login" class="text-sm text-primary hover:text-primary-700">
            Login
          </RouterLink>
        </template>
      </div>
    </div>
  </nav>
</template>
