<template>
  <v-card class="section-card" elevation="1" rounded="lg">
    <div class="section-title">Filters</div>

    <div class="section-body">
      <v-row class="ma-0">
        <v-col cols="12" md="6" class="pa-2">
          <div class="field-label">Search</div>
          <v-text-field
            v-model="searchQuery"
            placeholder="Search tasks..."
            variant="outlined"
            density="compact"
            hide-details
            prepend-inner-icon="mdi-magnify"
            color="#5c4fa3"
            clearable
            @update:modelValue="emitFilters"
            
          ></v-text-field>
        </v-col>

        <v-col cols="12" md="6" class="pa-2">
          <div class="field-label">Filter by category</div>
          <v-select
            v-model="selectedCategory"
            :items="filterCategories"
            variant="outlined"
            density="compact"
            hide-details
            color="#5c4fa3"
            @update:modelValue="emitFilters"
          ></v-select>
        </v-col>
      </v-row>
    </div>
  </v-card>
</template>

<script setup>
import { ref, defineEmits } from "vue";

const emit = defineEmits(["update-filters"]);

const searchQuery = ref("");
const selectedCategory = ref("All categories");

const filterCategories = ref([
  "All categories",
  "Work",
  "Personal",
  "Shopping",
]);

function emitFilters() {
  emit("update-filters", {
    search: searchQuery.value,
    category:
      selectedCategory.value === "All categories"
        ? null
        : selectedCategory.value,
  });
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
</style>