export const fetchTasks = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        { id: 1, title: 'Learn Vue', completed: false },
        { id: 2, title: 'Build App', completed: true },
      ])
    }, 800)
  })
}
