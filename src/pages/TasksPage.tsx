import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useTasks } from '../context/TaskContext'
import TaskCard from '../components/TaskCard/TaskCard'
import TaskForm from '../components/TaskForm/TaskForm'
import FilterBar from '../components/FilterBar/FilterBar'
import './TasksPage.css'

const TasksPage = () => {
  const { tasks, loading, error } = useTasks()
  const [showForm, setShowForm] = useState(false)
  const [filter, setFilter] = useState<'all' | 'active' | 'completed'>('all')
  const [priorityFilter, setPriorityFilter] = useState<'all' | 'low' | 'medium' | 'high'>('all')
  const [searchQuery, setSearchQuery] = useState('')

  const filteredTasks = tasks.filter(task => {
    // Фильтр по статусу
    if (filter === 'active' && task.completed) return false
    if (filter === 'completed' && !task.completed) return false

    // Фильтр по приоритету
    if (priorityFilter !== 'all' && task.priority !== priorityFilter) return false

    // Поиск
    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      return (
        task.title.toLowerCase().includes(query) ||
        task.description.toLowerCase().includes(query) ||
        task.category.toLowerCase().includes(query)
      )
    }

    return true
  })

  const sortedTasks = [...filteredTasks].sort((a, b) => {
    // Сначала невыполненные, потом выполненные
    if (a.completed !== b.completed) {
      return a.completed ? 1 : -1
    }
    // Затем по приоритету
    const priorityOrder = { high: 3, medium: 2, low: 1 }
    if (priorityOrder[a.priority] !== priorityOrder[b.priority]) {
      return priorityOrder[b.priority] - priorityOrder[a.priority]
    }
    // Затем по дате создания
    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  })

  if (loading && tasks.length === 0) {
    return <div className="loading">Загрузка задач...</div>
  }

  return (
    <div className="tasks-page">
      <div className="page-header">
        <h1>Мои задачи</h1>
        <button 
          className="btn-primary"
          onClick={() => setShowForm(!showForm)}
        >
          {showForm ? '✕ Отмена' : '+ Новая задача'}
        </button>
      </div>

      {error && (
        <div className="error-message">
          {error}
        </div>
      )}

      {showForm && (
        <div className="form-container">
          <TaskForm onClose={() => setShowForm(false)} />
        </div>
      )}

      <FilterBar
        filter={filter}
        priorityFilter={priorityFilter}
        searchQuery={searchQuery}
        onFilterChange={setFilter}
        onPriorityFilterChange={setPriorityFilter}
        onSearchChange={setSearchQuery}
      />

      {loading ? (
        <div className="loading">Обновление...</div>
      ) : sortedTasks.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">📝</div>
          <h2>Нет задач</h2>
          <p>
            {searchQuery || filter !== 'all' || priorityFilter !== 'all'
              ? 'Попробуйте изменить фильтры'
              : 'Создайте свою первую задачу!'}
          </p>
          {!showForm && (
            <button 
              className="btn-primary"
              onClick={() => setShowForm(true)}
            >
              Создать задачу
            </button>
          )}
        </div>
      ) : (
        <div className="tasks-grid">
          {sortedTasks.map(task => (
            <Link key={task.id} to={`/tasks/${task.id}`}>
              <TaskCard task={task} />
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}

export default TasksPage

