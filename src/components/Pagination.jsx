import React from 'react'

export default function Pagination({ currentPage, pageSize, total, onPageChange }) {
  const totalPages = Math.ceil(total / pageSize)
  
  if (totalPages <= 1) return null

  const getVisiblePages = () => {
    const delta = 2
    const range = []
    const rangeWithDots = []
    let l

    for (let i = Math.max(2, currentPage - delta); i <= Math.min(totalPages - 1, currentPage + delta); i++) {
      range.push(i)
    }

    if (currentPage - delta > 2) {
      rangeWithDots.push(1, '...')
    } else {
      rangeWithDots.push(1)
    }

    rangeWithDots.push(...range)

    if (currentPage + delta < totalPages - 1) {
      rangeWithDots.push('...', totalPages)
    } else {
      rangeWithDots.push(totalPages)
    }

    return rangeWithDots
  }

  return (
    <div className="pagination">
      <button 
        disabled={currentPage === 1} 
        onClick={() => onPageChange(currentPage - 1)}
        className="pagination-btn"
      >
        Anterior
      </button>
      
      <div className="pagination-pages">
        {getVisiblePages().map((page, index) => (
          <button
            key={index}
            onClick={() => typeof page === 'number' && onPageChange(page)}
            className={`pagination-page ${
              page === currentPage ? 'active' : ''
            } ${typeof page === 'string' ? 'dots' : ''}`}
            disabled={typeof page === 'string'}
          >
            {page}
          </button>
        ))}
      </div>
      
      <button 
        disabled={currentPage === totalPages} 
        onClick={() => onPageChange(currentPage + 1)}
        className="pagination-btn"
      >
        Siguiente
      </button>
    </div>
  )
}