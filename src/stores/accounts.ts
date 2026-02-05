import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { Account, AccountType, LabelItem } from '@/types/account'

export const useAccountsStore = defineStore('accounts', () => {
  const accounts = ref<Account[]>([])

  // Преобразование строки метки в массив объектов
  function parseLabel(labelString: string): LabelItem[] {
    if (!labelString.trim()) {
      return []
    }
    return labelString
      .split(';')
      .map(item => item.trim())
      .filter(item => item.length > 0)
      .map(item => ({ text: item }))
  }

  // Преобразование массива объектов метки в строку
  function labelToString(label: LabelItem[]): string {
    return label.map(item => item.text).join(';')
  }

  // Добавление новой учетной записи
  function addAccount() {
    const newAccount: Account = {
      id: crypto.randomUUID(),
      label: [],
      type: 'Локальная',
      login: '',
      password: ''
    }
    accounts.value.push(newAccount)
    return newAccount.id
  }

  // Обновление учетной записи
  function updateAccount(
    id: string,
    labelString: string,
    type: AccountType,
    login: string,
    password: string | null
  ) {
    const account = accounts.value.find(acc => acc.id === id)
    if (account) {
      account.label = parseLabel(labelString)
      account.type = type
      account.login = login
      account.password = password
    }
  }

  // Удаление учетной записи
  function deleteAccount(id: string) {
    const index = accounts.value.findIndex(acc => acc.id === id)
    if (index !== -1) {
      accounts.value.splice(index, 1)
    }
  }

  // Получение строкового представления метки для формы
  function getLabelString(id: string): string {
    const account = accounts.value.find(acc => acc.id === id)
    return account ? labelToString(account.label) : ''
  }

  return {
    accounts,
    addAccount,
    updateAccount,
    deleteAccount,
    getLabelString
  }
}, {
  persist: true
})
