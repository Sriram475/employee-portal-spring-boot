import { useEffect } from 'react'
import { Pencil, Trash2, X } from 'lucide-react'
import { formatSalary, getInitials } from '../utils/formatters'

export function EmployeeDetailModal({ employee, onClose, onEdit, onDelete }) {
  useEffect(() => {
    if (!employee) return
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [employee, onClose])

  if (!employee) return null

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="emp-detail-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="modal-card">
        <div className="modal-header">
          <h2 id="emp-detail-title" className="modal-title">
            Employee Details
            <span className="mono-id">#{employee.eid}</span>
          </h2>
          <button
            type="button"
            className="btn-icon"
            onClick={onClose}
            aria-label="Close details"
          >
            <X size={16} />
          </button>
        </div>

        <div className="modal-body">
          <div className="detail-hero">
            <span className="avatar detail-avatar" aria-hidden="true">
              {getInitials(employee.ename)}
            </span>
            <div>
              <h3 className="detail-name">{employee.ename || 'Unnamed'}</h3>
              <p className="detail-sub">
                {employee.city || '—'}, {employee.state || '—'}
              </p>
            </div>
          </div>

          <div className="detail-grid">
            <div className="detail-item">
              <div className="detail-item-label">Employee ID</div>
              <div className="detail-item-value mono-num">#{employee.eid}</div>
            </div>
            <div className="detail-item">
              <div className="detail-item-label">Age</div>
              <div className="detail-item-value mono-num">
                {employee.age !== null && employee.age !== undefined ? `${employee.age} years` : '—'}
              </div>
            </div>
            <div className="detail-item">
              <div className="detail-item-label">Salary</div>
              <div className="detail-item-value mono-num">{formatSalary(employee.salary)}</div>
            </div>
            <div className="detail-item">
              <div className="detail-item-label">Location</div>
              <div className="detail-item-value">
                {employee.city || '—'}, {employee.state || '—'}
              </div>
            </div>
          </div>
        </div>

        <div className="modal-footer">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => {
              onClose()
              onDelete(employee)
            }}
          >
            <Trash2 size={14} />
            Delete
          </button>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => {
              onClose()
              onEdit(employee)
            }}
          >
            <Pencil size={14} />
            Edit Employee
          </button>
        </div>
      </div>
    </div>
  )
}
