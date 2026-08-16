<template>
  <div
      v-if="toastStore.isVisible && toastStore.message"
      class="fixed bottom-5 left-1/2 z-[60] w-[calc(100%-2rem)] max-w-sm -translate-x-1/2
      rounded-xl px-4 py-3 text-center text-sm font-medium text-white shadow-lg
       sm:left-5 sm:w-auto sm:translate-x-0"
      :class="
            toastStore.type === 'success'
                ? 'bg-success-500'
                : 'bg-danger-500'
        "
      role="status"
  >
    {{ toastStore.message }}
  </div>
</template>

<script setup lang="ts">
const toastStore = useToastStore()

let timeout: ReturnType<typeof setTimeout>

watch(
    () => toastStore.isVisible,
    (isVisible) => {
      clearTimeout(timeout)

      if (!isVisible) {
        return
      }

      timeout = setTimeout(() => {
        toastStore.hideToast()
      }, 3000)
    }
)

onBeforeUnmount(() => {
  clearTimeout(timeout)
})
</script>