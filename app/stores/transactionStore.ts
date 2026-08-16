import {defineStore} from 'pinia'

import {getTransactions} from '~/services/transactionService'
import type {Transaction} from '#shared/types/transaction'

interface TransactionState {
    transactions: Transaction[]
    isLoading: boolean
    error: string | null
}

export const useTransactionStore = defineStore('transaction', {
    state: (): TransactionState => ({
        transactions: [],
        isLoading: true,
        error: null,
    }),

    actions: {
        async fetchTransactions() {
            this.isLoading = true
            this.error = null

            try {
                this.transactions = await getTransactions()
            } catch (error) {
                this.error =
                    error instanceof Error
                        ? error.message
                        : 'خطایی در دریافت تراکنش‌ها رخ داد.'
            } finally {
                this.isLoading = false
            }
        },

        addTransaction(transaction: Transaction) {
            this.transactions = [
                transaction,
                ...this.transactions,
            ]
        },
    },
})