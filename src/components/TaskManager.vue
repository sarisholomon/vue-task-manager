<template>
  <div>
    <TaskInput @add-task="taskStore.addTask" />
    <TaskFilters @update-filters="taskStore.updateFilters" />
    <TaskTable
      :tasks="taskStore.filteredTasks"
      @complete-task="taskStore.toggleComplete"
      @delete-task="taskStore.deleteTask"
    />
  </div>
</template>

<script setup>
import { useTaskStore } from "../stores/taskStore.js";
import TaskInput from "./TaskInput.vue";
import TaskFilters from "./TaskFilters.vue";
import TaskTable from "./TaskTable.vue";

const taskStore = useTaskStore();
</script>

<style scoped>
</style>