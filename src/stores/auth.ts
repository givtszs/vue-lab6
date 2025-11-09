import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import type { User } from '@/models/user.model';
import serviceProvider from "@/services";

export const useAuthStore = defineStore('auth', () => {
  const user = ref<User | null>(null);
  const token = ref<string | null>(localStorage.getItem('token'));

  const isAuthenticated = computed(() => !!token.value);
  const getUser = computed(() => user.value);
  const getToken = computed(() => token.value);

  async function login(email: string, password: string) {
    try {
      const response = await serviceProvider.getUsersService().login({ email, password });
      token.value = response.access_token;
      localStorage.setItem('token', token.value);

      user.value = await serviceProvider.getUsersService().profile(token.value);

      return true;
    } catch (error) {
      console.error('Login failed:', error);
      return false;
    }
  }

  function logout() {
    user.value = null;
    token.value = null;
    localStorage.removeItem('token');
  }

  return {
    user,
    token,
    isAuthenticated,
    getUser,
    getToken,
    login,
    logout,
  };
});
