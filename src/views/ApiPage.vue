<template>
  <div class="api-page">
    <h1>👥 Список пользователей</h1>
    
    <button @click="loadUsers" :disabled="store.loading" class="load-btn">
      {{ store.loading ? 'Загрузка...' : 'Загрузить данные' }}
    </button>

    <div v-if="store.users.length > 0" class="users-list">
      <div v-for="user in store.users" :key="user.id" class="user-card">
        <h3>{{ user.name }}</h3>
        <p><strong>Email:</strong> {{ user.email }}</p>
        <p><strong>Телефон:</strong> {{ user.phone }}</p>
        <p><strong>Город:</strong> {{ user.address.city }}</p>
        <p><strong>Компания:</strong> {{ user.company.name }}</p>
      </div>
    </div>

    <div v-else-if="!store.loading" class="no-data">
      <p>Нажмите кнопку для загрузки данных</p>
    </div>
  </div>
</template>

<script setup>
import { useAppStore } from '@/store/index'

const store = useAppStore()

const loadUsers = () => {
  store.fetchUsers()
}
</script>

<style scoped>
.api-page {
  padding: 2rem;
}

h1 {
  color: #667eea;
  text-align: center;
  margin-bottom: 2rem;
}

.load-btn {
  display: block;
  margin: 0 auto 2rem;
  padding: 1rem 2rem;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  border-radius: 5px;
  font-size: 1rem;
  cursor: pointer;
  transition: transform 0.3s;
}

.load-btn:hover:not(:disabled) {
  transform: translateY(-2px);
}

.load-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.users-list {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 1.5rem;
}

.user-card {
  background: white;
  padding: 1.5rem;
  border-radius: 10px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
  border-left: 4px solid #667eea;
}

.user-card h3 {
  color: #667eea;
  margin-bottom: 1rem;
}

.user-card p {
  margin: 0.5rem 0;
  font-size: 0.9rem;
}

.no-data {
  text-align: center;
  padding: 3rem;
  background: white;
  border-radius: 10px;
  color: #666;
}
</style>