<template>
  <div class="flex gap-2 mb-4">
    <input v-model="store.search" placeholder="Search..." class="border p-2 flex-1" />

    <select v-model="store.filter" class="border p-2">
      <option value="all">All</option>
      <option value="completed">Completed</option>
      <option value="pending">Pending</option>
    </select>
  </div>
</template>

<script setup>
import { useTaskStore } from '@/stores/taskStore'
const store = useTaskStore()
</script>
