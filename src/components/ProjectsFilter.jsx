import { useState } from 'react'
import './ProjectsFilter.css'

const ProjectsFilter = ({ onFilterChange }) => {
  const [activeFilter, setActiveFilter] = useState('all')
  
  const filters = [
    { key: 'all', label: 'All' },
    { key: 'web', label: 'Web Apps' },
    { key: 'mobile', label: 'Mobile' },
    { key: 'design', label: 'UI/UX' }
  ]

  const handleFilterClick = (filterKey) => {
    setActiveFilter(filterKey)
    if (onFilterChange) {
      onFilterChange(filterKey)
    }
  }

  return (
    <section className="projects-filter">
      <div className="container">
        <div className="filter-buttons">
          {filters.map(filter => (
            <button
              key={filter.key}
              className={`filter-btn ${activeFilter === filter.key ? 'active' : ''}`}
              onClick={() => handleFilterClick(filter.key)}
            >
              {filter.label}
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ProjectsFilter