<script setup lang="ts">
import type { Block } from '@direcblok/types';

defineProps<{
  block: Block;
}>();
</script>

<template>
  <div
    class="block-renderer"
    :class="`block--${block.type}`"
    :style="{
      padding: block.settings.padding,
      margin: block.settings.margin,
      background: block.settings.background,
      maxWidth: block.settings.max_width,
    }"
  >
    <slot :block="block" />
  </div>
</template>
