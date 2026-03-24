import { ref, computed } from 'vue';
import { directus } from '@/lib/directus';
import { login as sdkLogin, logout as sdkLogout, readMe } from '@directus/sdk';
import { config } from '@/config';

interface AuthUser {
  id: string;
  email: string;
  first_name: string | null;
  last_name: string | null;
}

const currentUser = ref<AuthUser | null>(null);
const isLoading = ref(false);

export function useAuth() {
  const isAuthenticated = computed(() => !!currentUser.value);

  async function login(email: string, password: string) {
    isLoading.value = true;
    try {
      await directus.request(sdkLogin(email, password, { mode: 'session' }));
      await fetchCurrentUser();
    } finally {
      isLoading.value = false;
    }
  }

  async function logout() {
    await directus.request(sdkLogout());
    currentUser.value = null;
  }

  async function fetchCurrentUser() {
    try {
      const res = await fetch(`${config.apiUrl}/my/sites`, {
        credentials: 'include',
      });
      if (res.ok) {
        const me = await directus.request(readMe());
        currentUser.value = me as AuthUser;
      }
    } catch {
      currentUser.value = null;
    }
  }

  return {
    currentUser,
    isAuthenticated,
    isLoading,
    login,
    logout,
    fetchCurrentUser,
  };
}
