import { Task, TaskFormData } from '../types/task'

// Mock service для демонстрации работы с API
// В реальном приложении здесь будут HTTP запросы

const STORAGE_KEY = 'tasks_storage'

// Инициализация с примерами задач
const getInitialTasks = (): Task[] => {
  const stored = localStorage.getItem(STORAGE_KEY)
  if (stored) {
    return JSON.parse(stored)
  }
  
  const initialTasks: Task[] = [
    {
      id: '1',
      title: 'Изучить React Hooks',
      description: 'Изучить useState, useEffect, useContext и другие хуки',
      completed: true,
      priority: 'high',
      createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
      dueDate: new Date(Date.now() + 86400000 * 3).toISOString(),
      category: 'Обучение'
    },
    {
      id: '2',
      title: 'Создать компонент TaskList',
      description: 'Реализовать список задач с фильтрацией',
      completed: false,
      priority: 'high',
      createdAt: new Date(Date.now() - 86400000).toISOString(),
      dueDate: new Date(Date.now() + 86400000).toISOString(),
      category: 'Разработка'
    },
    {
      id: '3',
      title: 'Написать тесты',
      description: 'Покрыть код unit-тестами',
      completed: false,
      priority: 'medium',
      createdAt: new Date().toISOString(),
      category: 'Тестирование'
    }
  ]
  
  localStorage.setItem(STORAGE_KEY, JSON.stringify(initialTasks))
  return initialTasks
}

let tasks: Task[] = getInitialTasks()

const saveTasks = () => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
}

// Имитация задержки сети
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))

export const taskService = {
  async getAllTasks(): Promise<Task[]> {
    await delay(300)
    tasks = getInitialTasks()
    return [...tasks]
  },

  async getTaskById(id: string): Promise<Task> {
    await delay(200)
    const task = tasks.find(t => t.id === id)
    if (!task) {
      throw new Error(`Задача с id ${id} не найдена`)
    }
    return task
  },

  async createTask(taskData: TaskFormData): Promise<Task> {
    await delay(400)
    const newTask: Task = {
      id: Date.now().toString(),
      ...taskData,
      completed: false,
      createdAt: new Date().toISOString(),
    }
    tasks.push(newTask)
    saveTasks()
    return newTask
  },

  async updateTask(id: string, taskData: Partial<TaskFormData & { completed: boolean }>): Promise<Task> {
    await delay(300)
    const taskIndex = tasks.findIndex(t => t.id === id)
    if (taskIndex === -1) {
      throw new Error(`Задача с id ${id} не найдена`)
    }
    
    const updatedTask: Task = {
      ...tasks[taskIndex],
      ...taskData,
    }
    tasks[taskIndex] = updatedTask
    saveTasks()
    return updatedTask
  },

  async deleteTask(id: string): Promise<void> {
    await delay(300)
    const taskIndex = tasks.findIndex(t => t.id === id)
    if (taskIndex === -1) {
      throw new Error(`Задача с id ${id} не найдена`)
    }
    tasks.splice(taskIndex, 1)
    saveTasks()
  },
}

