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

      <TransactionList :transactions="initialTransactions" />

      <TransactionSummary :transactions="initialTransactions" />
    </div>
  </main>
</template>

<script setup lang="ts">
import {initialTransactions} from '~/data/transactions'

useSeoMeta({
  title: 'لیست تراکنش‌ها',
  description: 'مشاهده درآمدها و هزینه‌های ثبت شده',
})
</script>