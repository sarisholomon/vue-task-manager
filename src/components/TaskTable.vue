<template>
  <v-card class="section-card" elevation="1" rounded="lg">
    <div class="section-title">Tasks</div>

    <v-data-table
      :headers="headers"
      :items="tasks"
      :group-by="groupBy"
      :items-per-page="-1"
      hide-default-footer
      class="tasks-table"
    >      <template v-slot:headers="{ columns }">
        <tr class="header-row">
          <template v-for="column in columns">
            <th v-if="column.key !== 'data-table-group'" :key="column.key" class="header-cell">
              {{ column.title }}
            </th>
          </template>
        </tr>
      </template>

      <template v-slot:group-header="{ item, columns, toggleGroup, isGroupOpen }">
        <tr class="group-row" @click="toggleGroup(item)">
          <td :colspan="columns.length - 1" class="group-cell">
            <v-icon size="18" class="mr-2" color="#5c4fa3">
              {{ item.value === 'Work' ? 'mdi-briefcase' : item.value === 'Personal' ? 'mdi-account' : 'mdi-cart' }}
            </v-icon>
            <strong>{{ item.value }}</strong>
            <span class="group-count">({{ item.items.length }} task{{ item.items.length !== 1 ? 's' : '' }})</span>
            <v-icon size="18" class="ml-2" color="#888">
              {{ isGroupOpen(item) ? 'mdi-chevron-down' : 'mdi-chevron-right' }}
            </v-icon>
          </td>
        </tr>
      </template>

      <template v-slot:item="{ item }">
        <TaskRow
          :task="item"
          @complete-task="handleComplete"
          @delete-task="handleDelete"
        />
      </template>

      <template v-slot:no-data>
        <div class="no-data">No tasks yet. Add one above!</div>
      </template>
    </v-data-table>
  </v-card>
</template>

<script setup>
import { defineProps, defineEmits } from "vue";
import TaskRow from "./TaskRow.vue";

defineProps({
  tasks: {
    type: Array,
    required: true,
  },
});

const emit = defineEmits(["complete-task", "delete-task"]);

const headers = [
  { title: "Task Name", key: "name", sortable: false },
  { title: "Status", key: "status", sortable: false },
  { title: "", key: "actions1", sortable: false },
  { title: "", key: "actions2", sortable: false },
];

const groupBy = [{ key: "category" }];

function handleComplete(taskId) {
  emit("complete-task", taskId);
}

function handleDelete(taskId) {
  emit("delete-task", taskId);
}
</script>

<style scoped>
.section-card {
  border: 1px solid #e0e0e0;
}
.section-title {
  font-size: 1rem;
  font-weight: 600;
  color: #333;
  padding: 14px 20px;
  border-bottom: 1px solid #eeeeee;
}
.tasks-table {
  background: white;
}
.header-row {
  background-color: white;
}
.header-cell {
  font-size: 0.8rem !important;
  font-weight: 700 !important;
  color: #555 !important;
  text-transform: uppercase;
  letter-spacing: 0.4px;
  padding: 12px 16px !important;
  border-bottom: 2px solid #eeeeee !important;
}
.group-row {
  background-color: #f2f0f9 !important;
  cursor: pointer;
}
.group-row:hover {
  background-color: #e8e5f5 !important;
}
.group-cell {
  padding: 10px 16px !important;
  font-size: 0.9rem;
  color: #333;
}
.group-count {
  margin-left: 6px;
  font-weight: 400;
  color: #777;
  font-size: 0.85rem;
}
.no-data {
  padding: 32px;
  text-align: center;
  color: #999;
}
</style>