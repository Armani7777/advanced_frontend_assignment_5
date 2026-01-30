import './FilterBar.css'

interface FilterBarProps {
  filter: 'all' | 'active' | 'completed'
  priorityFilter: 'all' | 'low' | 'medium' | 'high'
  searchQuery: string
  onFilterChange: (filter: 'all' | 'active' | 'completed') => void
  onPriorityFilterChange: (priority: 'all' | 'low' | 'medium' | 'high') => void
  onSearchChange: (query: string) => void
}

const FilterBar = ({
  filter,
  priorityFilter,
  searchQuery,
  onFilterChange,
  onPriorityFilterChange,
  onSearchChange
}: FilterBarProps) => {
  return (
    <div className="filter-bar">
      <div className="filter-group">
        <label>Статус:</label>
        <div className="filter-buttons">
          <button
            className={filter === 'all' ? 'active' : ''}
            onClick={() => onFilterChange('all')}
          >
            Все
          </button>
          <button
            className={filter === 'active' ? 'active' : ''}
            onClick={() => onFilterChange('active')}
          >
            Активные
          </button>
          <button
            className={filter === 'completed' ? 'active' : ''}
            onClick={() => onFilterChange('completed')}
          >
            Выполненные
          </button>
        </div>
      </div>

      <div className="filter-group">
        <label>Приоритет:</label>
        <select
          value={priorityFilter}
          onChange={(e) => onPriorityFilterChange(e.target.value as 'all' | 'low' | 'medium' | 'high')}
          className="priority-select"
        >
          <option value="all">Все</option>
          <option value="high">Высокий</option>
          <option value="medium">Средний</option>
          <option value="low">Низкий</option>
        </select>
      </div>

      <div className="filter-group search-group">
        <label>Поиск:</label>
        <input
          type="text"
          placeholder="Поиск по названию, описанию..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="search-input"
        />
      </div>
    </div>
  )
}

export default FilterBar

