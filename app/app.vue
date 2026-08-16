<template>
  <NuxtPage />

  <BaseToast />
</template>

<script setup lang="ts">
useHead({
  titleTemplate: (title) => {
    return title
        ? `Nuxt - ${title}`
        : 'Nuxt'
  },
})
</script>