<template>
  <main
      dir="rtl"
      class="min-h-screen bg-gray-50 px-3 py-5 text-right text-gray-900 sm:px-6 sm:py-8"
  >
    <div class="mx-auto flex w-full max-w-5xl flex-col gap-4">
      <div>
        <h1 class="text-xl font-bold sm:text-2xl">
          تراکنش‌های مالی
        </h1>

        <p class="mt-2 text-sm text-gray-500">
          لیست درآمدها و هزینه‌های شما
        </p>
      </div>

      <div
          class="flex w-full flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"
      >
        <CreateTransaction />

        <div class="w-full sm:max-w-xl">
          <TransactionFilters :active-type="activeType" />
        </div>
      </div>

      <div
          v-if="isLoading"
          class="flex min-h-48 items-center justify-center rounded-xl border border-gray-200 bg-white px-4"
      >
        <p class="text-center text-sm text-gray-500">
          در حال دریافت تراکنش‌ها...
        </p>
      </div>

      <div
          v-else-if="error"
          class="flex min-h-48 flex-col items-center justify-center gap-4 rounded-xl border border-danger-200 bg-white px-4 text-center"
      >
        <p class="text-sm text-danger-500">
          {{ error }}
        </p>

        <button
            type="button"
            class="cursor-pointer rounded-lg bg-gray-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-gray-800"
            @click="transactionStore.fetchTransactions"
        >
          تلاش مجدد
        </button>
      </div>

      <div
          v-else-if="filteredTransactions.length === 0"
          data-cy="empty-state"
          class="flex min-h-48 items-center justify-center rounded-xl border border-gray-200 bg-white px-4"
      >
        <p class="text-sm text-gray-500">
          تراکنشی پیدا نشد.
        </p>
      </div>

      <template v-else>
        <TransactionList
            :transactions="filteredTransactions"
        />

        <TransactionSummary
            :transactions="filteredTransactions"
        />
      </template>
    </div>
  </main>
</template>

<script setup lang="ts">
import type {TransactionType} from '#shared/types/transaction'

const route = useRoute()

const transactionStore = useTransactionStore()

const {
  transactions,
  isLoading,
  error,
} = storeToRefs(transactionStore)

const activeType = computed<'all' | TransactionType>(() => {
  return route.query.type === 'income' || route.query.type === 'expense'
      ? route.query.type
      : 'all'
})

const search = computed(() => {
  return typeof route.query.search === 'string'
      ? route.query.search.trim().toLowerCase()
      : ''
})

const filteredTransactions = computed(() => {
  return transactions.value.filter((transaction) => {
    const matchesType =
        activeType.value === 'all' ||
        transaction.type === activeType.value

    const matchesSearch =
        !search.value ||
        transaction.description
            .toLowerCase()
            .includes(search.value)

    return matchesType && matchesSearch
  })
})

onMounted(() => {
  transactionStore.fetchTransactions()
})

useSeoMeta({
  title: 'لیست تراکنش‌ها',
  description: 'مشاهده درآمدها و هزینه‌های ثبت شده',
})
</script>