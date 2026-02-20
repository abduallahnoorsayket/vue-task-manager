import { defineStore } from 'pinia'
import { fetchTasks } from '@/api/taskService'

export const useTaskStore = defineStore('task', {
  state: () => ({
    tasks: [],
    loading: false,
    error: null,
    search: '',
    filter: 'all',
  }),
  getters: {
    filteredTasks: (state) => {
      let result = state.tasks

      if (state.filter === 'completed') {
        result = result.filter((t) => t.completed)
      }
      if (state.filter === 'pending') {
        result = result.filter((t) => !t.completed)
      }
      if (state.search) {
        result = result.filter((t) => t.title.toLowerCase().includes(state.search.toLowerCase()))
      }
      return result
    },
  },
  actions: {
    async loadTasks() {
      try {
        this.loading = true
        this.tasks = await fetchTasks()
      } catch (e) {
        this.error = 'Failed to load tasks'
      } finally {
        this.loading = false
      }
    },
    addTask(title) {
      this.tasks.push({
        id: Date.now(),
        title,
        completed: false,
      })
    },
    deleteTask(id) {
      this.tasks = this.tasks.filter((t) => t.id !== id)
    },
    toggleTask(id) {
      const task = this.tasks.find((t) => t.id === id)
      task.completed = !task.completed
    },
    updateTask(id, newTitle) {
      const task = this.tasks.find((t) => t.id === id)
      task.title = newTitle
    },
  },
})
