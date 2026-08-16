import {initialTransactions} from '~/data/transactions'
import type {Transaction} from '#shared/types/transaction'

const delay = (ms: number) => {
    return new Promise((resolve) => setTimeout(resolve, ms))
}

export async function getTransactions(
    shouldFail = false
): Promise<Transaction[]> {
    await delay(700)

    if (shouldFail) {
        throw new Error('دریافت تراکنش‌ها با خطا مواجه شد.')
    }

    return initialTransactions
}