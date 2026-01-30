import { createContext, useContext, useState, useCallback, ReactNode } from 'react'
import { Task, TaskFormData } from '../types/task'
import { taskService } from '../services/taskService'

interface TaskContextType {
  tasks: Task[]
  loading: boolean
  error: string | null
  addTask: (taskData: TaskFormData) => Promise<void>
  updateTask: (id: string, taskData: Partial<TaskFormData & { completed: boolean }>) => Promise<void>
  deleteTask: (id: string) => Promise<void>
  toggleTaskComplete: (id: string) => Promise<void>
  getTaskById: (id: string) => Task | undefined
  fetchTasks: () => Promise<void>
}

const TaskContext = createContext<TaskContextType | undefined>(undefined)

export const useTasks = () => {
  const context = useContext(TaskContext)
  if (!context) {
    throw new Error('useTasks must be used within a TaskProvider')
  }
  return context
}

interface TaskProviderProps {
  children: ReactNode
}

export const TaskProvider = ({ children }: TaskProviderProps) => {
  const [tasks, setTasks] = useState<Task[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const fetchTasks = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const fetchedTasks = await taskService.getAllTasks()
      setTasks(fetchedTasks)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Ошибка загрузки задач')
    } finally {
      setLoading(false)
    }
  }, [])

  const addTask = useCallback(async (taskData: TaskFormData) => {
    setLoading(true)
    setError(null)
    try {
      const newTask = await taskService.createTask(taskData)
      setTasks(prev => [...prev, newTask])
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Ошибка создания задачи')
      throw err
    } finally {
      setLoading(false)
    }
  }, [])

  const updateTask = useCallback(async (id: string, taskData: Partial<TaskFormData & { completed: boolean }>) => {
    setLoading(true)
    setError(null)
    try {
      const updatedTask = await taskService.updateTask(id, taskData)
      setTasks(prev => prev.map(task => task.id === id ? updatedTask : task))
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Ошибка обновления задачи')
      throw err
    } finally {
      setLoading(false)
    }
  }, [])

  const deleteTask = useCallback(async (id: string) => {
    setLoading(true)
    setError(null)
    try {
      await taskService.deleteTask(id)
      setTasks(prev => prev.filter(task => task.id !== id))
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Ошибка удаления задачи')
      throw err
    } finally {
      setLoading(false)
    }
  }, [])

  const toggleTaskComplete = useCallback(async (id: string) => {
    const task = tasks.find(t => t.id === id)
    if (task) {
      await updateTask(id, { completed: !task.completed })
    }
  }, [tasks, updateTask])

  const getTaskById = useCallback((id: string) => {
    return tasks.find(task => task.id === id)
  }, [tasks])

  const value: TaskContextType = {
    tasks,
    loading,
    error,
    addTask,
    updateTask,
    deleteTask,
    toggleTaskComplete,
    getTaskById,
    fetchTasks,
  }

  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>
}

