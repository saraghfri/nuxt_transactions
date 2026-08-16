<template>
  <Teleport to="#teleports">
    <div v-if="open"
         dir="rtl"
         class="fixed inset-0 z-50 flex items-center justify-center px-3 py-4 sm:px-4"
         role="dialog"
         aria-modal="true"
    >
      <button
          type="button"
          aria-label="بستن مودال"
          class="absolute inset-0 bg-black/40"
          @click="emit('close')"
      />

      <div
          class="relative z-10 flex max-h-[calc(100vh-2rem)] w-full max-w-lg flex-col
          overflow-hidden rounded-2xl bg-white shadow-xl text-right"
      >
        <div
            class="flex shrink-0 items-center justify-between border-b border-gray-100 px-4 py-4 sm:px-6"
        >
          <h2 class="text-lg font-bold text-gray-900">
            {{ title }}
          </h2>

          <button
              type="button"
              aria-label="بستن"
              class="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg
              text-xl text-gray-500 transition hover:bg-gray-100 hover:text-gray-900"
              @click="emit('close')"
          >
            ×
          </button>
        </div>

        <div class="overflow-y-auto p-4 sm:p-6">
          <slot/>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
const props = defineProps<{
  open: boolean
  title?: string
}>()

const emit = defineEmits<{
  close: []
}>()

const handleKeydown = (event: KeyboardEvent) => {
  if (event.key === 'Escape') {
    emit('close')
  }
}

watch(
    () => props.open,
    (open) => {
      if (!import.meta.client) {
        return
      }

      document.body.style.overflow = open
          ? 'hidden'
          : ''

      if (open) {
        window.addEventListener('keydown', handleKeydown)
      } else {
        window.removeEventListener('keydown', handleKeydown)
      }
    }
)

onBeforeUnmount(() => {
  if (!import.meta.client) {
    return
  }

  document.body.style.overflow = ''
  window.removeEventListener('keydown', handleKeydown)
})
</script>