<template>
  <div id="app">
    <nav class="navbar">
      <RouterLink to="/" class="nav-link">📋 Главная</RouterLink>
      <RouterLink to="/api" class="nav-link">👥 Пользователи (API)</RouterLink>
      <RouterLink to="/form" class="nav-link">📝 Форма</RouterLink>
    </nav>

    <main class="container">
      <RouterView />
    </main>
  </div>
</template>

<script setup>
</script>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  background: #f5f5f5;
}

.navbar {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 1rem 2rem;
  display: flex;
  gap: 2rem;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
}

.nav-link {
  color: white;
  text-decoration: none;
  padding: 0.5rem 1rem;
  border-radius: 5px;
  font-weight: 600;
  transition: all 0.3s;
}

.nav-link:hover {
  background: rgba(255,255,255,0.2);
}

.nav-link.router-link-active {
  background: rgba(255,255,255,0.3);
}

.container {
  max-width: 1000px;
  margin: 2rem auto;
  padding: 0 1rem;
}
</style>