<template>
  <div id="app">
    <header class="app-header">
      <h1>Category Management</h1>
      <p class="subtitle">Manage your categories with ease</p>
    </header>
    <main>
      <CategoryList />
    </main>
  </div>
</template>

<script setup lang="ts">
import CategoryList from '@/components/CategoryList.vue'
</script>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html,
body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue',
    Arial, sans-serif;
  background: #f5f7fa;
  color: #333;
}

#app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.app-header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 40px 20px;
  text-align: center;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}

.app-header h1 {
  font-size: 36px;
  margin-bottom: 10px;
  font-weight: 700;
}

.subtitle {
  font-size: 16px;
  opacity: 0.9;
  margin: 0;
}

main {
  flex: 1;
  padding: 20px;
}

@media (max-width: 768px) {
  .app-header h1 {
    font-size: 24px;
  }

  .subtitle {
    font-size: 14px;
  }
}
</style>
