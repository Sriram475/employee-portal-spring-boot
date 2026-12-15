import { useEffect } from 'react'
import { AlertTriangle, X } from 'lucide-react'

export function DeleteConfirmModal({ employee, isDeleting, onClose, onConfirm }) {
  useEffect(() => {
    if (!employee) return
    const handleKeyDown = (event) => {
      if (event.key === 'Escape' && !isDeleting) onClose()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [employee, isDeleting, onClose])

  if (!employee) return null

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="del-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget && !isDeleting) onClose()
      }}
    >
      <div className="modal-card modal-sm">
        <div className="modal-header">
          <h2 id="del-modal-title" className="modal-title">
            <AlertTriangle size={17} color="var(--danger)" />
            Delete Employee
          </h2>
          <button
            type="button"
            className="btn-icon"
            onClick={onClose}
            disabled={isDeleting}
            aria-label="Close confirmation"
          >
            <X size={16} />
          </button>
        </div>

        <div className="modal-body">
          <p style={{ margin: 0, color: 'var(--text-secondary)' }}>
            Are you sure you want to permanently remove{' '}
            <strong style={{ color: 'var(--text-primary)' }}>{employee.ename}</strong> (
            <span className="mono-id">#{employee.eid}</span>)? This action cannot be undone.
          </p>
        </div>

        <div className="modal-footer">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={onClose}
            disabled={isDeleting}
          >
            Cancel
          </button>
          <button
            type="button"
            className="btn btn-danger"
            onClick={() => onConfirm(employee)}
            disabled={isDeleting}
          >
            {isDeleting ? 'Deleting...' : 'Delete Employee'}
          </button>
        </div>
      </div>
    </div>
  )
}
