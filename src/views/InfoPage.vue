<template>
  <div class="info-page">
    <h1>{{ store.pageTitle }}</h1>
    
    <div class="info-card">
      <h2>📖 Общая информация</h2>
      <p><strong>Автор:</strong> {{ store.author }}</p>
      <p><strong>Технологии:</strong> Vue 3, Vue Router, Pinia</p>
      <p><strong>Описание:</strong> Это SPA приложение с тремя страницами</p>
    </div>

    <div class="features">
      <h2>🎯 Возможности приложения:</h2>
      <ul>
        <li>✅ Навигация без перезагрузки страницы (Vue Router)</li>
        <li>✅ Централизованное управление состоянием (Pinia)</li>
        <li>✅ Получение данных с внешнего API</li>
        <li>✅ Отправка данных на сервер</li>
      </ul>
    </div>

    <div class="info-card">
      <h3>ℹ️ О технологии Pinia</h3>
      <p>
        Pinia - это официальный менеджер состояний для Vue 3. 
        Он позволяет хранить данные в одном месте и использовать их 
        в любом компоненте приложения.
      </p>
    </div>
  </div>
</template>

<script setup>
import { useAppStore } from '@/store/index'
import { onMounted } from 'vue'

const store = useAppStore()

// Вызываем действие при монтировании компонента
onMounted(() => {
  store.logInfo()
})
</script>

<style scoped>
.info-page {
  padding: 2rem;
}

h1 {
  color: #667eea;
  margin-bottom: 2rem;
  text-align: center;
}

.info-card {
  background: white;
  padding: 2rem;
  border-radius: 10px;
  margin-bottom: 2rem;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
}

h2 {
  color: #333;
  margin-bottom: 1rem;
}

.features {
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
  padding: 2rem;
  border-radius: 10px;
  margin-bottom: 2rem;
}

ul {
  list-style: none;
  padding: 0;
}

li {
  padding: 0.8rem 0;
  font-size: 1.1rem;
}

p {
  line-height: 1.6;
  margin: 0.5rem 0;
}
</style>