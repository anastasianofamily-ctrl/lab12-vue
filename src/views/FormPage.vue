<template>
  <div class="form-page">
    <h1>📝 Форма обратной связи</h1>

    <div class="form-container">
      <div class="form-group">
        <label for="firstName">Имя:</label>
        <input 
          type="text" 
          id="firstName" 
          v-model="store.formData.firstName"
          placeholder="Введите ваше имя"
          required
        />
      </div>

      <div class="form-group">
        <label for="lastName">Фамилия:</label>
        <input 
          type="text" 
          id="lastName" 
          v-model="store.formData.lastName"
          placeholder="Введите вашу фамилию"
          required
        />
      </div>

      <div class="form-group">
        <label for="email">Email:</label>
        <input 
          type="email" 
          id="email" 
          v-model="store.formData.email"
          placeholder="example@mail.com"
          required
        />
      </div>

      <button @click="submitForm" class="submit-btn">
        Отправить
      </button>

      <div v-if="store.submittedData" class="success-message">
        <h3>✅ Данные успешно отправлены!</h3>
        <p><strong>ID:</strong> {{ store.submittedData.id }}</p>
        <p><strong>Отправлено:</strong> {{ new Date().toLocaleString() }}</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useAppStore } from '@/store/index'

const store = useAppStore()

const submitForm = async () => {
  if (!store.formData.firstName || !store.formData.lastName) {
    alert('Пожалуйста, заполните все поля!')
    return
  }
  
  await store.submitForm()
  store.clearForm()
}
</script>

<style scoped>
.form-page {
  padding: 2rem;
  max-width: 600px;
  margin: 0 auto;
}

h1 {
  color: #667eea;
  text-align: center;
  margin-bottom: 2rem;
}

.form-container {
  background: white;
  padding: 2rem;
  border-radius: 10px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
}

.form-group {
  margin-bottom: 1.5rem;
}

label {
  display: block;
  margin-bottom: 0.5rem;
  font-weight: 600;
  color: #333;
}

input {
  width: 100%;
  padding: 0.8rem;
  border: 2px solid #ddd;
  border-radius: 5px;
  font-size: 1rem;
  transition: border-color 0.3s;
}

input:focus {
  outline: none;
  border-color: #667eea;
}

.submit-btn {
  width: 100%;
  padding: 1rem;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  border-radius: 5px;
  font-size: 1.1rem;
  cursor: pointer;
  transition: transform 0.3s;
}

.submit-btn:hover {
  transform: translateY(-2px);
}

.success-message {
  margin-top: 2rem;
  padding: 1.5rem;
  background: #d4edda;
  border: 1px solid #c3e6cb;
  border-radius: 5px;
  color: #155724;
}

.success-message h3 {
  margin-bottom: 1rem;
}
</style>