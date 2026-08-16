<template>
  <div
      class="w-full overflow-x-auto overscroll-x-contain rounded-xl border border-gray-200 bg-white"
  >
    <table class="w-full min-w-[760px] border-collapse">
      <thead class="bg-gray-100">
      <tr>
        <th
            v-for="column in columns"
            :key="column.key"
            class="whitespace-nowrap px-3 py-3 text-center text-sm font-semibold text-gray-700 sm:px-4"
        >
          {{ column.title }}
        </th>
      </tr>
      </thead>

      <tbody>
      <tr
          v-for="row in data"
          :key="getRowKey(row)"
          class="border-t border-gray-100"
      >
        <td
            v-for="column in columns"
            :key="column.key"
            class="whitespace-nowrap px-3 py-4 text-center text-sm text-gray-700 sm:px-4"
        >
          <slot
              name="cell"
              :row="row"
              :column="column"
          />
        </td>
      </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup lang="ts" generic="T">
interface TableColumn {
  key: string
  title: string
}

defineProps<{
  data: T[]
  columns: TableColumn[]
  getRowKey: (row: T) => string | number
}>()
</script>