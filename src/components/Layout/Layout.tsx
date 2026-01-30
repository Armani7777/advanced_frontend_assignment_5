import { ReactNode, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useTasks } from '../../context/TaskContext'
import './Layout.css'

interface LayoutProps {
  children: ReactNode
}

const Layout = ({ children }: LayoutProps) => {
  const location = useLocation()
  const { tasks, fetchTasks } = useTasks()

  useEffect(() => {
    fetchTasks()
  }, [fetchTasks])

  const completedTasks = tasks.filter(t => t.completed).length
  const totalTasks = tasks.length

  return (
    <div className="layout">
      <header className="header">
        <div className="container">
          <Link to="/" className="logo">
            <h1>📋 Task Manager</h1>
          </Link>
          <nav className="nav">
            <Link 
              to="/" 
              className={location.pathname === '/' ? 'active' : ''}
            >
              Главная
            </Link>
            <Link 
              to="/tasks" 
              className={location.pathname.startsWith('/tasks') ? 'active' : ''}
            >
              Задачи {totalTasks > 0 && `(${totalTasks})`}
            </Link>
            <Link 
              to="/about" 
              className={location.pathname === '/about' ? 'active' : ''}
            >
              О проекте
            </Link>
          </nav>
          {totalTasks > 0 && (
            <div className="stats">
              <span className="stat-item">
                Выполнено: {completedTasks}/{totalTasks}
              </span>
            </div>
          )}
        </div>
      </header>
      <main className="main">
        <div className="container">
          {children}
        </div>
      </main>
      <footer className="footer">
        <div className="container">
          <p>&copy; 2024 Advanced Frontend Assignment 5. Все права защищены.</p>
        </div>
      </footer>
    </div>
  )
}

export default Layout

