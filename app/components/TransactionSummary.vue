<template>
  <div class="grid gap-4 sm:grid-cols-3">
    <div
        data-cy="summary-income"
        class="rounded-xl border border-gray-200 bg-white p-4 text-center"
    >
      <p class="text-sm text-gray-500">
        جمع درآمد
      </p>

      <p class="mt-2 text-lg font-bold text-success-500">
        +{{ formatAmount(income) }}
      </p>
    </div>

    <div
        data-cy="summary-expense"
        class="rounded-xl border border-gray-200 bg-white p-4 text-center"
    >
      <p class="text-sm text-gray-500">
        جمع هزینه
      </p>

      <p class="mt-2 text-lg font-bold text-danger-500">
        -{{ formatAmount(expense) }}
      </p>
    </div>

    <div
        data-cy="summary-balance"
        class="rounded-xl border border-gray-200 bg-white p-4 text-center"
    >
      <p class="text-sm text-gray-500">
        مانده کل
      </p>

      <p
          class="mt-2 text-lg font-bold"
          :class="
                    balance >= 0
                        ? 'text-success-500'
                        : 'text-danger-500'
                "
      >
        {{ balance >= 0 ? '+' : '-' }}{{ formatAmount(Math.abs(balance)) }}
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import type {Transaction} from '#shared/types/transaction'

const props = defineProps<{
  transactions: Transaction[]
}>()

const income = computed(() => {
  return props.transactions.reduce((total, transaction) => {
    return transaction.type === 'income'
        ? total + transaction.amount
        : total
  }, 0)
})

const expense = computed(() => {
  return props.transactions.reduce((total, transaction) => {
    return transaction.type === 'expense'
        ? total + transaction.amount
        : total
  }, 0)
})

const balance = computed(() => income.value - expense.value)

const formatAmount = (amount: number) => {
  return amount.toLocaleString('fa-IR')
}
</script>