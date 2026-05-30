<template>
  <v-card class="section-card" elevation="1" rounded="lg">
    <div class="section-title">Add New Task</div>

    <div class="section-body">
      <v-row align="end" class="ma-0">
        <v-col cols="12" md="5" class="pa-2">
          <div class="field-label">Task name</div>
          <v-text-field
            v-model="taskName"
            placeholder="Enter task name"
            variant="outlined"
            density="compact"
            hide-details="auto"
            color="#5c4fa3"
          ></v-text-field>
        </v-col>

        <v-col cols="12" md="4" class="pa-2">
          <div class="field-label">Category</div>
          <v-select
            v-model="taskCategory"
            :items="categories"
            placeholder="Select category"
            variant="outlined"
            density="compact"
            hide-details
            color="#5c4fa3"
          ></v-select>
        </v-col>

        <v-col cols="12" md="3" class="pa-2">
          <v-btn
            color="#5c4fa3"
            variant="flat"
            block
            height="40"
            class="text-none font-weight-bold add-btn"
            @click="handleAddTask"
            :disabled="!taskName || !taskCategory"
          >
            + Add
          </v-btn>
        </v-col>
      </v-row>
    </div>
  </v-card>
</template>

<script setup>
import { ref, defineEmits } from "vue";

const emit = defineEmits(["add-task"]);

const taskName = ref("");
const taskCategory = ref("");
const categories = ref(["Work", "Personal", "Shopping"]);

function handleAddTask() {
  if (!taskName.value || !taskCategory.value) return;
  emit("add-task", {
    id: Date.now(),
    name: taskName.value,
    category: taskCategory.value,
    isCompleted: false,
  });
  taskName.value = "";
  taskCategory.value = null;
}
</script>

<style scoped>
.section-card {
  margin-bottom: 16px;
  border: 1px solid #e0e0e0;
}
.section-title {
  font-size: 1rem;
  font-weight: 600;
  color: #333;
  padding: 14px 20px;
  border-bottom: 1px solid #eeeeee;
}
.section-body {
  padding: 12px 12px 16px;
}
.field-label {
  font-size: 0.82rem;
  font-weight: 500;
  color: #555;
  margin-bottom: 4px;
}
.add-btn {
  color: white;
  letter-spacing: 0.3px;
}
</style>