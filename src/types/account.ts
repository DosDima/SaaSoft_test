export type AccountType = 'LDAP' | 'Локальная'

export interface LabelItem {
  text: string
}

export interface Account {
  id: string
  label: LabelItem[] // Массив объектов { text: элемент метки }
  type: AccountType
  login: string
  password: string | null // null для LDAP
}

export interface AccountFormData {
  label: string // Строковое представление метки (через ;)
  type: AccountType
  login: string
  password: string
}
