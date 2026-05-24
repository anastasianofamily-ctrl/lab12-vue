import { defineStore } from 'pinia'

export const useAppStore = defineStore('app', {
  // STATE - реактивные данные
  state: () => ({
    // Данные для первой страницы
    pageTitle: 'Лабораторная работа №12',
    author: 'Студент группы N',
    
    // Данные для второй страницы (API)
    users: [],
    loading: false,
    
    // Данные для формы
    formData: {
      firstName: '',
      lastName: '',
      email: ''
    },
    submittedData: null
  }),
  
  // ACTIONS - методы для работы с данными
  actions: {
    // Простое действие
    logInfo() {
      console.log('Приложение загружено')
    },
    
    // Запрос данных с API
    async fetchUsers() {
      this.loading = true
      try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users')
        const result = await response.json()
        this.users = result
        console.log('Получены данные:', this.users)
      } catch (error) {
        console.error('Ошибка при загрузке:', error)
      } finally {
        this.loading = false
      }
    },
    
    // Отправка формы
    async submitForm() {
      const postData = {
        title: this.formData.firstName,
        body: this.formData.lastName,
        email: this.formData.email,
        userId: 1
      }
      
      try {
        const response = await fetch('https://jsonplaceholder.typicode.com/posts', {
          method: 'POST',
          body: JSON.stringify(postData),
          headers: {
            'Content-type': 'application/json; charset=UTF-8',
          },
        })
        const json = await response.json()
        this.submittedData = json
        console.log('Отправлено:', json)
        return json
      } catch (error) {
        console.error('Ошибка отправки:', error)
      }
    },
    
    // Очистка формы
    clearForm() {
      this.formData = {
        firstName: '',
        lastName: '',
        email: ''
      }
    }
  }
})