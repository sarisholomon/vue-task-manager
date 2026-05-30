<template>
  <v-app>
    <v-main class="app-bg">
      <div class="top-header">Task Manager</div>
      <v-container max-width="860" class="py-6">
        <TaskManager />
      </v-container>
    </v-main>
  </v-app>
</template>

<script setup>
import TaskManager from './components/TaskManager.vue'
</script>

<style>
body { font-family: 'Segoe UI', Arial, sans-serif; }
.app-bg { background-color: #ebebeb; min-height: 100vh; }
.top-header {
  background: linear-gradient(135deg, #5c4fa3, #7b5cbf);
  color: white;
  font-size: 1.1rem;
  font-weight: 600;
  padding: 14px 24px;
}
</style>
