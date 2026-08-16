import {defineStore} from 'pinia'

export type ToastType = 'success' | 'error'

interface ToastState {
    message: string
    type: ToastType
    isVisible: boolean
}

export const useToastStore = defineStore('toast', {
    state: (): ToastState => ({
        message: '',
        type: 'success',
        isVisible: false,
    }),

    actions: {
        showToast(message: string, type: ToastType) {
            this.message = message
            this.type = type
            this.isVisible = true
        },

        hideToast() {
            this.isVisible = false
        },
    },
})