<script setup>
import { onMounted } from 'vue'
import { useTaskStore } from '@/stores/taskStore'
import TaskForm from '@/components/TaskForm.vue'
import TaskList from '@/components/TaskList.vue'
import FilterBar from '@/components/FilterBar.vue'
import Loader from '@/components/Loader.vue'

const store = useTaskStore()
onMounted(() => store.loadTasks())
</script>

<template>
  <div class="p-6 max-w-2xl mx-auto">
    <h1 class="text-2xl font-bold mb-4">Task Manager</h1>

    <TaskForm />
    <FilterBar />
    <Loader v-if="store.loading" />
    <TaskList v-else />
  </div>
</template>
