<template>
  <div class="flex w-full flex-col gap-3 sm:flex-row sm:items-center">
    <input
        v-model="search"
        data-cy="transaction-search"
        type="text"
        placeholder="جستجو در توضیحات..."
        class="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-gray-400 sm:min-w-[280px]"
    >

    <div class="flex w-full gap-2 sm:w-auto">
      <NuxtLink
          v-for="filter in filters"
          :key="filter.value"
          :data-cy="`filter-${filter.value}`"
          :to="getFilterTo(filter.value)"
          class="flex-1 whitespace-nowrap rounded-lg px-4 py-2.5 text-center text-sm font-medium transition sm:flex-none"
          :class="
                    activeType === filter.value
                        ? 'bg-gray-900 text-white'
                        : 'border border-gray-200 bg-white text-gray-600 hover:bg-gray-50'
                "
      >
        {{ filter.label }}
      </NuxtLink>
    </div>
  </div>
</template>

<script setup lang="ts">
import type {TransactionType} from '#shared/types/transaction'

const props = defineProps<{
  activeType: 'all' | TransactionType
}>()

const route = useRoute()
const router = useRouter()

const filters: {
  label: string
  value: 'all' | TransactionType
}[] = [
  {
    label: 'همه',
    value: 'all',
  },
  {
    label: 'درآمد',
    value: 'income',
  },
  {
    label: 'هزینه',
    value: 'expense',
  },
]

const search = ref(
    typeof route.query.search === 'string'
        ? route.query.search
        : ''
)

let searchTimeout: ReturnType<typeof setTimeout>

watch(search, (value) => {
  clearTimeout(searchTimeout)

  searchTimeout = setTimeout(async () => {
    const normalizedSearch = value.trim()

    const currentSearch =
        typeof route.query.search === 'string'
            ? route.query.search
            : ''

    if (normalizedSearch === currentSearch) {
      return
    }

    const query = {
      ...route.query,
    }

    if (normalizedSearch) {
      query.search = normalizedSearch
    } else {
      delete query.search
    }

    await router.replace({
      path: route.path,
      query,
    })
  }, 400)
})

watch(
    () => route.query.search,
    (value) => {
      const nextSearch =
          typeof value === 'string'
              ? value
              : ''

      if (nextSearch !== search.value) {
        search.value = nextSearch
      }
    }
)

onBeforeUnmount(() => {
  clearTimeout(searchTimeout)
})

const getFilterTo = (type: 'all' | TransactionType) => {
  const query = {
    ...route.query,
  }

  if (type === 'all') {
    delete query.type
  } else {
    query.type = type
  }

  return {
    path: route.path,
    query,
  }
}
</script>