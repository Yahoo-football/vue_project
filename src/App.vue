<template>
  <div id="app">
    <AuthPanel />
    <main class="content">
      <CategoryList />
    </main>
  </div>
</template>

<script setup lang="ts">
import AuthPanel from '@/components/AuthPanel.vue'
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
  font-family: Inter, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
  background: #eef4ff;
  color: #102a43;
}

#app {
  min-height: 100vh;
}

.content {
  padding: 0 24px 32px;
}

@media (max-width: 640px) {
  .content {
    padding: 0 12px 20px;
  }
}
</style>
