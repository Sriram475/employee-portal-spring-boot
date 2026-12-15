import { AlertCircle, CheckCircle2, X } from 'lucide-react'

export function ToastContainer({ toasts, onDismiss }) {
  if (toasts.length === 0) return null

  return (
    <div className="toast-container" aria-live="polite" aria-atomic="true">
      {toasts.map((toast) => (
        <div key={toast.id} className={`toast ${toast.type}`} role="status">
          <div className="toast-body">
            {toast.type === 'success' ? (
              <CheckCircle2 size={16} className="toast-icon success" aria-hidden="true" />
            ) : (
              <AlertCircle size={16} className="toast-icon error" aria-hidden="true" />
            )}
            <span>{toast.message}</span>
          </div>
          <button
            type="button"
            className="btn-icon"
            style={{ width: 24, height: 24 }}
            onClick={() => onDismiss(toast.id)}
            aria-label="Dismiss notification"
          >
            <X size={13} />
          </button>
        </div>
      ))}
    </div>
  )
}
