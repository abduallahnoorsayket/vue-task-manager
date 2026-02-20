<template>
  <div class="flex justify-between items-center border p-2 mb-2 rounded">
    <div>
      <input type="checkbox" @change="store.toggleTask(task.id)" :checked="task.completed" />
      <span :class="{ 'line-through': task.completed }" class="ml-2">
        {{ task.title }}
      </span>
    </div>

    <button @click="store.deleteTask(task.id)" class="text-red-500">Delete</button>
  </div>
</template>

<script setup>
import { useTaskStore } from '@/stores/taskStore'
defineProps(['task'])
const store = useTaskStore()
</script>
