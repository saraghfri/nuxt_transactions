<template>
  <div>
    <button
        data-cy="create-transaction"
        type="button"
        class="w-full cursor-pointer whitespace-nowrap rounded-lg bg-gray-900
        px-4 py-2.5 text-sm font-medium text-white transition hover:bg-gray-800 sm:w-auto"
        @click="openModal"
    >
      ثبت تراکنش جدید
    </button>

    <BaseModal
        :open="isOpen"
        title="ثبت تراکنش جدید"
        @close="closeModal"
    >
      <form
          data-cy="transaction-form"
          class="flex flex-col gap-4"
          novalidate
          @submit.prevent="handleSubmit"
      >
        <div>
          <label
              for="amount"
              class="mb-2 block text-sm font-medium text-gray-700"
          >
            مبلغ
          </label>

          <input
              id="amount"
              v-model="formData.amount"
              data-cy="transaction-amount"
              type="number"
              min="1000"
              placeholder="مبلغ تراکنش"
              class="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-gray-400"
          >

          <p
              v-if="errors.amount"
              data-cy="error-amount"
              class="mt-1 text-xs text-danger-500"
          >
            {{ errors.amount }}
          </p>
        </div>

        <div>
          <label
              for="type"
              class="mb-2 block text-sm font-medium text-gray-700"
          >
            نوع تراکنش
          </label>

          <select
              id="type"
              v-model="formData.type"
              data-cy="transaction-type"
              class="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-gray-400"
          >
            <option value="expense">
              هزینه
            </option>

            <option value="income">
              درآمد
            </option>
          </select>
        </div>

        <div>
          <label
              for="category"
              class="mb-2 block text-sm font-medium text-gray-700"
          >
            دسته‌بندی
          </label>

          <select
              id="category"
              v-model="formData.category"
              data-cy="transaction-category"
              class="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-gray-400"
          >
            <option value="">
              انتخاب دسته‌بندی
            </option>

            <option
                v-for="category in categories"
                :key="category"
                :value="category"
            >
              {{ category }}
            </option>
          </select>

          <p
              v-if="errors.category"
              data-cy="error-category"
              class="mt-1 text-xs text-danger-500"
          >
            {{ errors.category }}
          </p>
        </div>

        <div>
          <label
              for="description"
              class="mb-2 block text-sm font-medium text-gray-700"
          >
            توضیحات
          </label>

          <input
              id="description"
              v-model="formData.description"
              data-cy="transaction-description"
              type="text"
              placeholder="توضیحات تراکنش"
              class="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-gray-400"
          >

          <p
              v-if="errors.description"
              data-cy="error-description"
              class="mt-1 text-xs text-danger-500"
          >
            {{ errors.description }}
          </p>
        </div>

        <button
            data-cy="submit-transaction"
            type="submit"
            class="mt-2 cursor-pointer rounded-lg bg-gray-900 px-4 py-3 text-sm font-medium text-white transition hover:bg-gray-800"
        >
          ثبت تراکنش
        </button>
      </form>
    </BaseModal>
  </div>
</template>

<script setup lang="ts">
import type {TransactionType} from '#shared/types/transaction'

interface FormData {
  amount: string | number
  type: TransactionType
  category: string
  description: string
}

interface FormErrors {
  amount?: string
  category?: string
  description?: string
}

const categories = [
  'حقوق',
  'خرید',
  'حمل و نقل',
  'رستوران',
  'فریلنس',
  'اینترنت',
  'تفریح',
  'سلامت',
  'هدیه',
  'سایر',
]

const initialFormData: FormData = {
  amount: '',
  type: 'expense',
  category: '',
  description: '',
}

const transactionStore = useTransactionStore()
const toastStore = useToastStore()

const isOpen = ref(false)

const formData = reactive<FormData>({
  ...initialFormData,
})

const errors = reactive<FormErrors>({})

const resetForm = () => {
  Object.assign(formData, initialFormData)

  errors.amount = undefined
  errors.category = undefined
  errors.description = undefined
}

const openModal = () => {
  isOpen.value = true
}

const closeModal = () => {
  isOpen.value = false
  resetForm()
}

const validate = () => {
  errors.amount = undefined
  errors.category = undefined
  errors.description = undefined

  const amount = Number(formData.amount)

  if (formData.amount === '') {
    errors.amount = 'مبلغ را وارد کنید.'
  } else if (amount < 1000) {
    errors.amount = 'مبلغ باید حداقل ۱,۰۰۰ تومان باشد.'
  }

  if (!formData.category) {
    errors.category = 'دسته‌بندی را انتخاب کنید.'
  }

  if (!formData.description.trim()) {
    errors.description = 'توضیحات را وارد کنید.'
  }

  return !errors.amount &&
      !errors.category &&
      !errors.description
}

const handleSubmit = () => {
  if (!validate()) {
    return
  }

  transactionStore.addTransaction({
    id: Date.now(),
    amount: Number(formData.amount),
    type: formData.type,
    category: formData.category,
    description: formData.description.trim(),
    date: new Date().toISOString().slice(0, 10),
  })

  closeModal()

  toastStore.showToast(
      'تراکنش با موفقیت ثبت شد.',
      'success'
  )
}
</script>