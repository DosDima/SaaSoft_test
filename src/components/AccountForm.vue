<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import InputText from 'primevue/inputtext'
import Dropdown from 'primevue/dropdown'
import Password from 'primevue/password'
import Button from 'primevue/button'
import { useAccountsStore } from '@/stores/accounts'
import type { Account, AccountType } from '@/types/account'

interface Props {
  account: Account
}

const props = defineProps<Props>()

const store = useAccountsStore()

const label = ref(store.getLabelString(props.account.id))
const type = ref<AccountType>(props.account.type)
const login = ref(props.account.login)
const password = ref(props.account.password || '')

const errors = ref({
  label: false,
  login: false,
  password: false
})

const accountTypes: { label: string; value: AccountType }[] = [
  { label: 'LDAP', value: 'LDAP' },
  { label: 'Локальная', value: 'Локальная' }
]

const showPassword = computed(() => type.value === 'Локальная')

// Валидация метки
function validateLabel() {
  if (label.value.length > 50) {
    errors.value.label = true
    return false
  }
  errors.value.label = false
  return true
}

// Валидация логина
function validateLogin() {
  if (!login.value.trim() || login.value.length > 100) {
    errors.value.login = true
    return false
  }
  errors.value.login = false
  return true
}

// Валидация пароля
function validatePassword() {
  if (showPassword.value) {
    if (!password.value.trim() || password.value.length > 100) {
      errors.value.password = true
      return false
    }
  }
  errors.value.password = false
  return true
}

// Общая валидация
function validate() {
  const isLabelValid = validateLabel()
  const isLoginValid = validateLogin()
  const isPasswordValid = validatePassword()

  return isLabelValid && isLoginValid && isPasswordValid
}

// Сохранение учетной записи
function saveAccount() {
  if (validate()) {
    store.updateAccount(
      props.account.id,
      label.value,
      type.value,
      login.value.trim(),
      showPassword.value ? password.value : null
    )
  }
}

// Обработка потери фокуса для текстовых полей
function onBlur(field: 'label' | 'login' | 'password') {
  if (field === 'label') {
    validateLabel()
  } else if (field === 'login') {
    validateLogin()
  } else if (field === 'password') {
    validatePassword()
  }
  saveAccount()
}

// Обработка изменения типа записи
function onTypeChange() {
  if (!showPassword.value) {
    password.value = ''
    errors.value.password = false
  }
  saveAccount()
}

// Удаление учетной записи
function deleteAccount() {
  store.deleteAccount(props.account.id)
}

// Инициализация значений при монтировании компонента
watch(() => props.account.id, () => {
  label.value = store.getLabelString(props.account.id)
  type.value = props.account.type
  login.value = props.account.login
  password.value = props.account.password || ''
}, { immediate: true })
</script>

<template>
  <tr class="account-row">
    <td class="cell-labels">
      <InputText
        v-model="label"
        :class="{ 'p-invalid': errors.label }"
        :maxlength="50"
        :minlength="2"
        placeholder="Метки"
        class="cell-input"
        @blur="onBlur('label')"
      />
    </td>
    <td class="cell-type">
      <Dropdown
        v-model="type"
        :options="accountTypes"
        optionLabel="label"
        optionValue="value"
        placeholder="Тип записи"
        class="cell-input"
        @change="onTypeChange"
      />
    </td>
    <td :colspan="showPassword ? 1 : 2" class="cell-login" :class="{ 'cell-login-full': !showPassword }">
      <InputText
        v-model="login"
        :class="{ 'p-invalid': errors.login }"
        :maxlength="100"
        placeholder="Значение"
        class="cell-input"
        @blur="onBlur('login')"
      />
    </td>
    <td v-if="showPassword" class="cell-password">
      <Password
        v-model="password"
        :class="{ 'p-invalid': errors.password }"
        :maxlength="100"
        placeholder="Пароль"
        :feedback="false"
        toggleMask
        class="cell-input cell-password-input"
        @blur="onBlur('password')"
      />
    </td>
    <td class="cell-actions">
      <Button
        icon="pi pi-trash"
        severity="danger"
        text
        rounded
        class="delete-btn"
        aria-label="Удалить учетную запись"
        @click="deleteAccount"
      />
    </td>
  </tr>
</template>

<style scoped>
.account-row td {
  padding: 0.5rem 1rem;
  vertical-align: middle;
  border-bottom: 1px solid #eee;
}

.account-row:last-child td {
  border-bottom: none;
}

.cell-input {
  width: 100%;
  min-width: 200px;
}

.cell-labels {
  min-width: 140px;
}

.cell-type {
  min-width: 120px;
}

.cell-login {
  min-width: 120px;
}

.cell-password {
  min-width: 160px;
}

.cell-actions {
  width: 3rem;
  text-align: center;
  padding-left: 0.5rem;
}

.delete-btn {
  width: 2.25rem;
  height: 2.25rem;
  min-width: 2.25rem;
  padding: 0;
  color: #dc3545;
}

.delete-btn:hover {
  background: rgba(220, 53, 69, 0.1);
}

:deep(.p-password) {
  width: 100%;
}

:deep(.p-password-input) {
  width: 100%;
}
</style>
