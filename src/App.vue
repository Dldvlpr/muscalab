<script setup>
import GrainOverlay from '@/components/GrainOverlay.vue'
</script>

<template>
  <GrainOverlay />
  <router-view v-slot="{ Component }">
    <transition name="route-fade" mode="out-in">
      <component :is="Component" />
    </transition>
  </router-view>
</template>
