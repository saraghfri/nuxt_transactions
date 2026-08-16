import moment from 'moment-jalaali'

export const formatAmount = (amount: number) => {
    return amount.toLocaleString('fa-IR')
}

export const formatDate = (date: string) => {
    return moment(date).format('jYYYY/jMM/jDD')
}