import { defineStore } from 'pinia';
import { ref } from 'vue';
import type { Site } from '@direcblok/types';

export const useSiteStore = defineStore('site', () => {
  const currentSite = ref<Site | null>(null);

  function setSite(site: Site) {
    currentSite.value = site;
  }

  function clearSite() {
    currentSite.value = null;
  }

  return { currentSite, setSite, clearSite };
});
