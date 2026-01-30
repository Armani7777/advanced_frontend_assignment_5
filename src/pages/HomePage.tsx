import { Link } from 'react-router-dom'
import { useTasks } from '../context/TaskContext'
import './HomePage.css'

const HomePage = () => {
  const { tasks, loading } = useTasks()
  
  const completedTasks = tasks.filter(t => t.completed).length
  const pendingTasks = tasks.filter(t => !t.completed).length
  const highPriorityTasks = tasks.filter(t => t.priority === 'high' && !t.completed).length

  return (
    <div className="home-page">
      <div className="hero">
        <h1>Добро пожаловать в Task Manager</h1>
        <p className="subtitle">
          Современное приложение для управления задачами, созданное с использованием React, TypeScript и лучших практик разработки
        </p>
        <Link to="/tasks" className="cta-button">
          Начать работу
        </Link>
      </div>

      {loading ? (
        <div className="loading">Загрузка...</div>
      ) : (
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon">📊</div>
            <div className="stat-value">{tasks.length}</div>
            <div className="stat-label">Всего задач</div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">✅</div>
            <div className="stat-value">{completedTasks}</div>
            <div className="stat-label">Выполнено</div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">⏳</div>
            <div className="stat-value">{pendingTasks}</div>
            <div className="stat-label">В процессе</div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">🔥</div>
            <div className="stat-value">{highPriorityTasks}</div>
            <div className="stat-label">Высокий приоритет</div>
          </div>
        </div>
      )}

      <div className="features">
        <h2>Возможности приложения</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">⚡</div>
            <h3>Быстрая работа</h3>
            <p>Оптимизированное приложение с использованием React и Vite</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🎨</div>
            <h3>Современный UI</h3>
            <p>Красивый и интуитивно понятный интерфейс</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">📱</div>
            <h3>Адаптивный дизайн</h3>
            <p>Работает на всех устройствах - от мобильных до десктопов</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🔒</div>
            <h3>Надежность</h3>
            <p>TypeScript обеспечивает типобезопасность кода</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default HomePage

