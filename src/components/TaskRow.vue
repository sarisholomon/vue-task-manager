<template>
  <tr class="task-row">
    <td class="task-name-cell">{{ task.name }}</td>
    <td class="task-cell">
      <span class="status-badge" :class="task.isCompleted ? 'badge-completed' :  'badge-progress'">
        <v-icon size="12" class="mr-1">
          {{ task.isCompleted ? 'mdi-check-circle'  : 'mdi-clock-outline' }}
        </v-icon>
        {{ task.isCompleted ? 'Completed' : task.status || 'In Progress' }}
      </span>
    </td>
    <td class="task-cell">
      <v-btn
        size="small"
        variant="flat"
        color="#4cae4c"
        class="action-btn"
        :disabled="task.isCompleted"
        @click="completeTask"
      >
        <v-icon size="14" class="mr-1">mdi-check</v-icon>
        Complete
      </v-btn>
    </td>
    <td class="task-cell">
      <v-btn
        size="small"
        variant="flat"
        color="#d9534f"
        class="action-btn"
        @click="deleteTask"
      >
        <v-icon size="14" class="mr-1">mdi-delete</v-icon>
        Delete
      </v-btn>
    </td>
  </tr>
</template>

<script setup>
import { defineProps, defineEmits } from "vue";

const props = defineProps({
  task: {
    type: Object,
    required: true,
  },
});

const emit = defineEmits(["complete-task", "delete-task"]);

function completeTask() {
  emit("complete-task", props.task.id);
}

function deleteTask() {
  emit("delete-task", props.task.id);
}
</script>

<style scoped>
.task-row {
  border-bottom: 1px solid #f0f0f0;
  transition: background-color 0.15s;
}
.task-row:hover {
  background-color: #fafafa;
}
.task-name-cell {
  padding: 10px 16px !important;
  font-size: 0.9rem;
  font-weight: 500;
  color: #222;
}
.task-cell {
  padding: 10px 16px !important;
}
.status-badge {
  display: inline-flex;
  align-items: center;
  padding: 3px 10px;
  border-radius: 12px;
  font-size: 0.75rem;
  font-weight: 600;
}
.badge-completed {
  background-color: #dff0d8;
  color: #3c763d;
}
.badge-progress {
  background-color: #fcf8e3;
  color: #8a6d3b;
}

.action-btn {
  color: white !important;
  text-transform: none;
  font-size: 0.78rem;
  font-weight: 600;
  min-width: 84px;
  height: 28px;
}
.action-btn:disabled {
  opacity: 0.45;
}
</style>