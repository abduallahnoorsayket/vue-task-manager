<template lang="">
  <form @submit.prevent="submit" class="flex gap-2 mb-4">
    <input v-model="title" class="border p-2 flex-1" placeholder="New Task" />
    <button class="bg-blue-500 text-white px-4 py-2 rounded">Add</button>
  </form>
</template>
<script setup>
import { ref } from 'vue'
import { useTaskStore } from '@/stores/taskStore'

const store = useTaskStore()
const title = ref('')

const submit = () => {
  if (!title.value) return
  store.addTask(title.value)
  title.value = ''
}
</script>
<style lang=""></style>
