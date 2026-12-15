import { Building2, Plus, RefreshCw } from 'lucide-react'

export function HeaderBar({ status, isLoading, onRefresh, onAddClick }) {
  const statusLabel =
    status === 'online'
      ? 'API Connected'
      : status === 'offline'
        ? 'API Offline'
        : 'Connecting...'

  return (
    <header className="top-header">
      <div className="header-inner">
        <div className="brand-group">
          <div className="brand-logo" aria-hidden="true">
            <Building2 size={20} />
          </div>
          <div>
            <h1 className="brand-title">Employee Portal</h1>
            <p className="brand-subtitle">Workforce Directory &amp; Records</p>
          </div>
        </div>

        <div className="header-actions">
          <span
            className={`status-pill ${status === 'online' ? 'online' : status === 'offline' ? 'offline' : ''}`}
            title="Spring Boot backend connection status"
          >
            <span className="status-dot" aria-hidden="true" />
            {statusLabel}
          </span>

          <button
            type="button"
            className="btn btn-secondary"
            onClick={onRefresh}
            disabled={isLoading}
          >
            <RefreshCw size={14} className={isLoading ? 'spin' : ''} />
            Refresh
          </button>

          <button type="button" className="btn btn-primary" onClick={onAddClick}>
            <Plus size={15} />
            Add Employee
          </button>
        </div>
      </div>
    </header>
  )
}
