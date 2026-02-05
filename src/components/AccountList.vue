<script setup lang="ts">
import { computed } from 'vue'
import Button from 'primevue/button'
import AccountForm from './AccountForm.vue'
import { useAccountsStore } from '@/stores/accounts'

const store = useAccountsStore()

const accounts = computed(() => store.accounts)

function addAccount() {
  store.addAccount()
}
</script>

<template>
  <div class="account-list">
    <div class="header">
      <h1>Учетные записи</h1>
      <Button
        icon="pi pi-plus"
        severity="secondary"
        rounded
        text
        class="add-btn"
        aria-label="Добавить учетную запись"
        @click="addAccount"
      />
    </div>

    <div class="hint-box">
      <span class="hint-icon" aria-hidden="true">?</span>
      <span class="hint-text">
        Для указания нескольких меток для одной пары логин/пароль используйте разделитель ;
      </span>
    </div>

    <div v-if="accounts.length === 0" class="empty-state">
      <p>Нет учетных записей. Нажмите кнопку «+» для создания новой.</p>
    </div>

    <div v-else class="table-wrap">
      <table class="accounts-table">
        <thead>
          <tr>
            <th>Метки</th>
            <th>Тип записи</th>
            <th>Логин</th>
            <th>Пароль</th>
            <th class="col-actions"></th>
          </tr>
        </thead>
        <tbody>
          <AccountForm
            v-for="account in accounts"
            :key="account.id"
            :account="account"
          />
        </tbody>
      </table>
    </div>
  </div>
</template>

<style scoped>
.account-list {
  max-width: 100%;
  margin: 0 auto;
  padding: 2rem;
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.header h1 {
  margin: 0;
  color: #212529;
  font-size: 1.5rem;
  font-weight: 700;
}

.add-btn {
  width: 2.5rem;
  height: 2.5rem;
  min-width: 2.5rem;
  padding: 0;
  border: 1px solid #dee2e6;
  border-radius: 6px;
}

.add-btn:hover {
  background: #f1f3f5;
}

.hint-box {
  display: flex;
  align-items: flex-start;
  gap: 0.5rem;
  padding: 0.75rem 1rem;
  margin-bottom: 1.25rem;
  background: #f1f3f5;
  border-radius: 6px;
  color: #495057;
  font-size: 0.9rem;
}

.hint-icon {
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 1.25rem;
  height: 1.25rem;
  border-radius: 50%;
  background: #adb5bd;
  color: #fff;
  font-weight: 600;
  font-size: 0.75rem;
}

.hint-text {
  line-height: 1.4;
}

.empty-state {
  text-align: center;
  padding: 2rem;
  color: #6c757d;
  background: #f8f9fa;
  border-radius: 6px;
}

.empty-state p {
  margin: 0;
  font-size: 0.95rem;
}

.table-wrap {
  overflow-x: auto;
  border: 1px solid #dee2e6;
  border-radius: 6px;
  background: #fff;
}

.accounts-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.9rem;
}

.accounts-table th {
  text-align: left;
  padding: 0.75rem 1rem;
  background: #f8f9fa;
  font-weight: 600;
  color: #495057;
  border-bottom: 1px solid #dee2e6;
}

.accounts-table th.col-actions {
  width: 3rem;
  text-align: center;
}

@media (max-width: 768px) {
  .header h1 {
    font-size: 1.25rem;
  }
}
</style>
