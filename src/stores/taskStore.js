import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { useLocalStorage } from '@vueuse/core'

export const useTaskStore = defineStore('taskStore', () => {
    // const tasks = ref([])
    const tasks = useLocalStorage('my-tasks-key', [])
    const currentSearch = ref("");
    const currentCategory = ref(null);

    const filteredTasks = computed(() => {
        return tasks.value.filter(task => {

            const matchesSearch = task.name.toLowerCase().includes(currentSearch.value.toLowerCase());

            const matchesCategory = currentCategory.value ? task.category === currentCategory.value : true;

            return matchesSearch && matchesCategory;
        });
    });

    function updateFilters(filters) {
        currentSearch.value = filters.search || "";
        currentCategory.value = filters.category;
    }

    function addTask(newTask) {
        tasks.value.push(newTask)
    }

    function deleteTask(taskId) {
        tasks.value = tasks.value.filter(task => task.id !== taskId)
    }

    function toggleComplete(taskId) {
        const task = tasks.value.find(task => task.id === taskId)
        if (task) {
            task.isCompleted = !task.isCompleted
        }
    }

    return {
        tasks,
        addTask,
        deleteTask,
        toggleComplete,
        filteredTasks,
        updateFilters
    }
})