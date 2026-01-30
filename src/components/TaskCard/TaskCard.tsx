import { Task } from '../../types/task'
import './TaskCard.css'

interface TaskCardProps {
  task: Task
}

const TaskCard = ({ task }: TaskCardProps) => {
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
    <div className={`task-card ${task.completed ? 'completed' : ''}`}>
      <div className="task-card-header">
        <h3 className="task-card-title">{task.title}</h3>
        {task.completed && <span className="completed-badge">✓</span>}
      </div>
      
      <p className="task-card-description">
        {task.description.length > 100 
          ? `${task.description.substring(0, 100)}...` 
          : task.description}
      </p>

      <div className="task-card-footer">
        <div className="task-card-tags">
          <span 
            className="priority-tag"
            style={{ backgroundColor: priorityColors[task.priority] }}
          >
            {priorityLabels[task.priority]}
          </span>
          <span className="category-tag">{task.category}</span>
        </div>
        
        {task.dueDate && (
          <div className="task-card-date">
            📅 {new Date(task.dueDate).toLocaleDateString('ru-RU', {
              day: 'numeric',
              month: 'short'
            })}
          </div>
        )}
      </div>
    </div>
  )
}

export default TaskCard

