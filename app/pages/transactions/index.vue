<template>
  <main
      dir="rtl"
      class="min-h-screen bg-gray-50 px-3 py-5 text-right text-gray-900 sm:px-6 sm:py-8"
  >
    <div class="mx-auto flex w-full max-w-4xl flex-col gap-4">
      <div>
        <h1 class="text-xl font-bold sm:text-2xl">
          تراکنش‌های مالی
        </h1>

        <p class="mt-2 text-sm text-gray-500">
          لیست درآمدها و هزینه‌های شما
        </p>
      </div>

      <TransactionFilters :active-type="activeType" />

      <template v-if="filteredTransactions.length">
        <TransactionList
            :transactions="filteredTransactions"
        />

        <TransactionSummary
            :transactions="filteredTransactions"
        />
      </template>

      <div
          v-else
          class="flex min-h-48 items-center justify-center rounded-xl border border-gray-200 bg-white px-4"
      >
        <p class="text-sm text-gray-500">
          تراکنشی پیدا نشد.
        </p>
      </div>
    </div>
  </main>
</template>

<script setup lang="ts">
import {initialTransactions} from '~/data/transactions'
import type {TransactionType} from '#shared/types/transaction'

const route = useRoute()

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
  return initialTransactions.filter((transaction) => {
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

useSeoMeta({
  title: 'لیست تراکنش‌ها',
  description: 'مشاهده درآمدها و هزینه‌های ثبت شده',
})
</script>