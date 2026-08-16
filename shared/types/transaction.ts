export type TransactionType = 'income' | 'expense'

export interface Transaction {
    id: number
    amount: number
    type: TransactionType
    category: string
    description: string
    date: string
}