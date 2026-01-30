import { useParams, useNavigate, Link } from 'react-router-dom'
import { useState } from 'react'
import { useTasks } from '../context/TaskContext'
import TaskForm from '../components/TaskForm/TaskForm'
import './TaskDetailPage.css'

const TaskDetailPage = () => {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { getTaskById, deleteTask, toggleTaskComplete, loading } = useTasks()
  const [isEditing, setIsEditing] = useState(false)
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)

  const task = id ? getTaskById(id) : undefined

  if (!task) {
    return (
      <div className="task-detail-page">
        <div className="error-state">
          <h2>Задача не найдена</h2>
          <p>Задача с указанным ID не существует</p>
          <Link to="/tasks" className="btn-primary">
            Вернуться к списку задач
          </Link>
        </div>
      </div>
    )
  }

  const handleDelete = async () => {
    if (id) {
      await deleteTask(id)
      navigate('/tasks')
    }
  }

  const handleToggleComplete = async () => {
    if (id) {
      await toggleTaskComplete(id)
    }
  }

  const priorityColors = {
    low: '#48bb78',
    medium: '#ed8936',
    high: '#f56565'
  }

  const priorityLabels = {
    low: 'Низкий',
    medium: 'Средний',
    high: 'Высокий'
  }

  return (
    <div className="task-detail-page">
      <Link to="/tasks" className="back-link">
        ← Назад к списку задач
      </Link>

      {isEditing ? (
        <div className="edit-container">
          <TaskForm
            task={task}
            onClose={() => setIsEditing(false)}
          />
        </div>
      ) : (
        <div className="task-detail">
          <div className="task-header">
            <div className="task-title-section">
              <h1>{task.title}</h1>
              <div className="task-meta">
                <span 
                  className="priority-badge"
                  style={{ backgroundColor: priorityColors[task.priority] }}
                >
                  {priorityLabels[task.priority]} приоритет
                </span>
                <span className="category-badge">{task.category}</span>
                <span className={`status-badge ${task.completed ? 'completed' : 'pending'}`}>
                  {task.completed ? '✅ Выполнено' : '⏳ В процессе'}
                </span>
              </div>
            </div>
            <div className="task-actions">
              <button
                className="btn-secondary"
                onClick={handleToggleComplete}
                disabled={loading}
              >
                {task.completed ? 'Отметить невыполненной' : 'Отметить выполненной'}
              </button>
              <button
                className="btn-secondary"
                onClick={() => setIsEditing(true)}
              >
                Редактировать
              </button>
              <button
                className="btn-danger"
                onClick={() => setShowDeleteConfirm(true)}
              >
                Удалить
              </button>
            </div>
          </div>

          <div className="task-content">
            <div className="task-section">
              <h3>Описание</h3>
              <p>{task.description || 'Описание отсутствует'}</p>
            </div>

            <div className="task-info-grid">
              <div className="info-item">
                <span className="info-label">Дата создания:</span>
                <span className="info-value">
                  {new Date(task.createdAt).toLocaleDateString('ru-RU', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                  })}
                </span>
              </div>
              {task.dueDate && (
                <div className="info-item">
                  <span className="info-label">Срок выполнения:</span>
                  <span className="info-value">
                    {new Date(task.dueDate).toLocaleDateString('ru-RU', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </span>
                </div>
              )}
              <div className="info-item">
                <span className="info-label">Приоритет:</span>
                <span className="info-value">{priorityLabels[task.priority]}</span>
              </div>
              <div className="info-item">
                <span className="info-label">Категория:</span>
                <span className="info-value">{task.category}</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {showDeleteConfirm && (
        <div className="modal-overlay" onClick={() => setShowDeleteConfirm(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <h3>Подтверждение удаления</h3>
            <p>Вы уверены, что хотите удалить задачу "{task.title}"?</p>
            <div className="modal-actions">
              <button
                className="btn-secondary"
                onClick={() => setShowDeleteConfirm(false)}
              >
                Отмена
              </button>
              <button
                className="btn-danger"
                onClick={handleDelete}
              >
                Удалить
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default TaskDetailPage

