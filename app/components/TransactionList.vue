<template>
  <BaseTable
      :data="transactions"
      :columns="columns"
      :get-row-key="getRowKey"
  >
    <template #cell="{ row, column }">
      <template v-if="column.key === 'amount'">
                <span
                    class="font-medium"
                    :class="
                        row.type === 'income'
                            ? 'text-success-500'
                            : 'text-danger-500'
                    "
                >
                    {{ row.type === 'income' ? '+' : '-' }}{{ formatAmount(row.amount) }}
                </span>
      </template>

      <template v-else-if="column.key === 'type'">
        {{ row.type === 'income' ? 'درآمد' : 'هزینه' }}
      </template>

      <template v-else-if="column.key === 'category'">
        {{ row.category }}
      </template>

      <template v-else-if="column.key === 'description'">
        {{ row.description }}
      </template>

      <template v-else-if="column.key === 'date'">
        {{ formatDate(row.date) }}
      </template>
    </template>
  </BaseTable>
</template>

<script setup lang="ts">
import moment from 'moment-jalaali'

import type {Transaction} from '#shared/types/transaction'

defineProps<{
  transactions: Transaction[]
}>()

const columns = [
  {
    key: 'amount',
    title: 'مبلغ',
  },
  {
    key: 'type',
    title: 'نوع',
  },
  {
    key: 'category',
    title: 'دسته‌بندی',
  },
  {
    key: 'description',
    title: 'توضیحات',
  },
  {
    key: 'date',
    title: 'تاریخ',
  },
]

const getRowKey = (transaction: Transaction) => transaction.id

const formatAmount = (amount: number) => {
  return amount.toLocaleString('fa-IR')
}

const formatDate = (date: string) => {
  return moment(date).format('jYYYY/jMM/jDD')
}
</script>