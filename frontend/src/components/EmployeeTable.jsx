import {
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  Eye,
  Hash,
  MapPin,
  Pencil,
  Plus,
  Search,
  Trash2,
  Users,
  X,
} from 'lucide-react'
import { formatSalary, getInitials } from '../utils/formatters'

function SortIndicator({ column, sortConfig }) {
  if (sortConfig.key !== column) {
    return <ArrowUpDown size={13} aria-hidden="true" />
  }
  return sortConfig.direction === 'asc' ? (
    <ArrowUp size={13} aria-hidden="true" />
  ) : (
    <ArrowDown size={13} aria-hidden="true" />
  )
}

export function EmployeeTable({
  employees,
  totalCount,
  isLoading,
  searchQuery,
  onSearchChange,
  stateFilter,
  onStateFilterChange,
  availableStates,
  sortConfig,
  onSortChange,
  lookupId,
  onLookupIdChange,
  onLookupSubmit,
  isLookingUp,
  onView,
  onEdit,
  onDelete,
  onAddClick,
  onClearFilters,
}) {
  const columns = [
    { key: 'eid', label: 'ID' },
    { key: 'ename', label: 'Employee' },
    { key: 'age', label: 'Age', alignRight: true },
    { key: 'salary', label: 'Salary', alignRight: true },
    { key: 'city', label: 'City' },
    { key: 'state', label: 'State' },
  ]

  const hasFilters = Boolean(searchQuery.trim() || stateFilter !== 'ALL')

  return (
    <section className="panel" aria-label="Employee directory">
      <div className="toolbar">
        <div className="toolbar-left">
          <div className="input-with-icon">
            <Search size={15} className="input-icon" aria-hidden="true" />
            <input
              type="text"
              className="input input-search"
              placeholder="Search by ID, name, city, or state..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              aria-label="Search employees"
            />
            {searchQuery && (
              <button
                type="button"
                className="input-clear-btn"
                onClick={() => onSearchChange('')}
                aria-label="Clear search"
              >
                <X size={13} />
              </button>
            )}
          </div>

          <select
            className="select"
            value={stateFilter}
            onChange={(e) => onStateFilterChange(e.target.value)}
            aria-label="Filter by state"
          >
            <option value="ALL">All states</option>
            {availableStates.map((st) => (
              <option key={st} value={st}>
                {st}
              </option>
            ))}
          </select>
        </div>

        <form className="toolbar-right lookup-form" onSubmit={onLookupSubmit}>
          <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
            <Hash size={13} className="input-icon" style={{ left: 10 }} aria-hidden="true" />
            <input
              type="number"
              min="1"
              step="1"
              className="input lookup-input"
              style={{ paddingLeft: 26 }}
              placeholder="Emp ID"
              value={lookupId}
              onChange={(e) => onLookupIdChange(e.target.value)}
              aria-label="Lookup employee by ID"
            />
          </div>
          <button
            type="submit"
            className="btn btn-secondary"
            disabled={!lookupId.trim() || isLookingUp}
          >
            {isLookingUp ? 'Finding...' : 'Find by ID'}
          </button>
        </form>
      </div>

      {isLoading && totalCount === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">
            <Users size={22} />
          </div>
          <p className="empty-title">Loading employees...</p>
          <p className="empty-desc">Fetching records from the Employee Portal service.</p>
        </div>
      ) : totalCount === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">
            <Users size={22} />
          </div>
          <p className="empty-title">No employees yet</p>
          <p className="empty-desc">
            Your directory is empty. Add your first employee record to get started.
          </p>
          <button type="button" className="btn btn-primary" onClick={onAddClick}>
            <Plus size={15} />
            Add First Employee
          </button>
        </div>
      ) : employees.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">
            <Search size={22} />
          </div>
          <p className="empty-title">No matching employees</p>
          <p className="empty-desc">
            No employee records matched your current search or state filter.
          </p>
          {hasFilters && (
            <button type="button" className="btn btn-secondary" onClick={onClearFilters}>
              Clear filters
            </button>
          )}
        </div>
      ) : (
        <>
          <div className="table-wrap">
            <table className="emp-table">
              <thead>
                <tr>
                  {columns.map((col) => (
                    <th
                      key={col.key}
                      className={`sortable ${col.alignRight ? 'text-right' : ''}`}
                      onClick={() => onSortChange(col.key)}
                    >
                      <span className="th-sort">
                        {col.label}
                        <SortIndicator column={col.key} sortConfig={sortConfig} />
                      </span>
                    </th>
                  ))}
                  <th className="text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {employees.map((emp) => (
                  <tr key={emp.eid}>
                    <td>
                      <span className="mono-id">#{emp.eid}</span>
                    </td>
                    <td>
                      <div className="emp-cell">
                        <span className="avatar" aria-hidden="true">
                          {getInitials(emp.ename)}
                        </span>
                        <button
                          type="button"
                          className="emp-name-btn"
                          onClick={() => onView(emp.eid)}
                        >
                          {emp.ename || 'Unnamed'}
                        </button>
                      </div>
                    </td>
                    <td className="text-right mono-num">{emp.age ?? '—'}</td>
                    <td className="text-right mono-num">{formatSalary(emp.salary)}</td>
                    <td>
                      <span className="location-badge">
                        <MapPin size={13} aria-hidden="true" />
                        {emp.city || '—'}
                      </span>
                    </td>
                    <td>
                      <span className="state-pill">{emp.state || '—'}</span>
                    </td>
                    <td className="text-right">
                      <div className="row-actions">
                        <button
                          type="button"
                          className="btn-icon"
                          title={`View employee #${emp.eid}`}
                          aria-label={`View ${emp.ename}`}
                          onClick={() => onView(emp.eid)}
                        >
                          <Eye size={15} />
                        </button>
                        <button
                          type="button"
                          className="btn-icon"
                          title={`Edit employee #${emp.eid}`}
                          aria-label={`Edit ${emp.ename}`}
                          onClick={() => onEdit(emp)}
                        >
                          <Pencil size={15} />
                        </button>
                        <button
                          type="button"
                          className="btn-icon danger"
                          title={`Delete employee #${emp.eid}`}
                          aria-label={`Delete ${emp.ename}`}
                          onClick={() => onDelete(emp)}
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mobile-cards">
            {employees.map((emp) => (
              <article key={emp.eid} className="mobile-card">
                <div className="mobile-card-top">
                  <div className="emp-cell">
                    <span className="avatar" aria-hidden="true">
                      {getInitials(emp.ename)}
                    </span>
                    <div>
                      <button
                        type="button"
                        className="emp-name-btn"
                        onClick={() => onView(emp.eid)}
                      >
                        {emp.ename || 'Unnamed'}
                      </button>
                      <div>
                        <span className="mono-id">#{emp.eid}</span>
                      </div>
                    </div>
                  </div>
                  <div className="row-actions">
                    <button
                      type="button"
                      className="btn-icon"
                      aria-label={`View ${emp.ename}`}
                      onClick={() => onView(emp.eid)}
                    >
                      <Eye size={15} />
                    </button>
                    <button
                      type="button"
                      className="btn-icon"
                      aria-label={`Edit ${emp.ename}`}
                      onClick={() => onEdit(emp)}
                    >
                      <Pencil size={15} />
                    </button>
                    <button
                      type="button"
                      className="btn-icon danger"
                      aria-label={`Delete ${emp.ename}`}
                      onClick={() => onDelete(emp)}
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>

                <div className="mobile-card-meta">
                  <div>
                    <span className="mobile-meta-label">Salary</span>
                    <span className="mobile-meta-val mono-num">{formatSalary(emp.salary)}</span>
                  </div>
                  <div>
                    <span className="mobile-meta-label">Age</span>
                    <span className="mobile-meta-val mono-num">{emp.age ?? '—'}</span>
                  </div>
                  <div>
                    <span className="mobile-meta-label">City</span>
                    <span className="mobile-meta-val">{emp.city || '—'}</span>
                  </div>
                  <div>
                    <span className="mobile-meta-label">State</span>
                    <span className="mobile-meta-val">{emp.state || '—'}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </>
      )}

      <div className="panel-footer">
        <span>
          Showing <strong>{employees.length}</strong> of <strong>{totalCount}</strong>{' '}
          {totalCount === 1 ? 'employee' : 'employees'}
        </span>
        {hasFilters && (
          <button type="button" className="btn btn-ghost" onClick={onClearFilters}>
            Reset filters
          </button>
        )}
      </div>
    </section>
  )
}
