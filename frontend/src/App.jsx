import { useCallback, useEffect, useMemo, useState } from 'react'
import { AlertCircle } from 'lucide-react'
import {
  createEmployee,
  deleteEmployee,
  getAllEmployees,
  getEmployeeById,
  updateEmployee,
} from './api/employeeApi'
import { DeleteConfirmModal } from './components/DeleteConfirmModal'
import { EmployeeDetailModal } from './components/EmployeeDetailModal'
import { EmployeeFormModal } from './components/EmployeeFormModal'
import { EmployeeTable } from './components/EmployeeTable'
import { HeaderBar } from './components/HeaderBar'
import { StatsGrid } from './components/StatsGrid'
import { ToastContainer } from './components/ToastContainer'

export default function App() {
  const [employees, setEmployees] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [apiStatus, setApiStatus] = useState('checking')
  const [loadError, setLoadError] = useState('')

  const [searchQuery, setSearchQuery] = useState('')
  const [stateFilter, setStateFilter] = useState('ALL')
  const [sortConfig, setSortConfig] = useState({ key: 'eid', direction: 'asc' })

  const [lookupId, setLookupId] = useState('')
  const [isLookingUp, setIsLookingUp] = useState(false)
  const [selectedEmployee, setSelectedEmployee] = useState(null)

  const [formModal, setFormModal] = useState({ isOpen: false, mode: 'create', employee: null })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formError, setFormError] = useState('')

  const [deleteTarget, setDeleteTarget] = useState(null)
  const [isDeleting, setIsDeleting] = useState(false)

  const [toasts, setToasts] = useState([])

  const addToast = useCallback((type, message) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`
    setToasts((prev) => [...prev, { id, type, message }])
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((item) => item.id !== id))
    }, 4500)
  }, [])

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((item) => item.id !== id))
  }, [])

  const fetchEmployees = useCallback(async () => {
    setIsLoading(true)
    setLoadError('')
    try {
      const data = await getAllEmployees()
      setEmployees(Array.isArray(data) ? data : [])
      setApiStatus('online')
    } catch (err) {
      setApiStatus(err.isNetworkError ? 'offline' : 'online')
      setLoadError(err.message || 'Failed to load employees.')
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    let ignore = false

    async function loadInitial() {
      try {
        const data = await getAllEmployees()
        if (ignore) return
        setEmployees(Array.isArray(data) ? data : [])
        setApiStatus('online')
      } catch (err) {
        if (ignore) return
        setApiStatus(err.isNetworkError ? 'offline' : 'online')
        setLoadError(err.message || 'Failed to load employees.')
      } finally {
        if (!ignore) {
          setIsLoading(false)
        }
      }
    }

    loadInitial()
    return () => {
      ignore = true
    }
  }, [])

  const availableStates = useMemo(() => {
    const unique = new Set(
      employees.map((emp) => (emp.state || '').trim()).filter(Boolean),
    )
    return Array.from(unique).sort((a, b) => a.localeCompare(b))
  }, [employees])

  const filteredAndSortedEmployees = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()

    const filtered = employees.filter((emp) => {
      if (stateFilter !== 'ALL' && (emp.state || '').trim() !== stateFilter) {
        return false
      }
      if (!query) return true
      const idMatch = String(emp.eid ?? '').includes(query)
      const nameMatch = (emp.ename || '').toLowerCase().includes(query)
      const cityMatch = (emp.city || '').toLowerCase().includes(query)
      const stateMatch = (emp.state || '').toLowerCase().includes(query)
      return idMatch || nameMatch || cityMatch || stateMatch
    })

    const { key, direction } = sortConfig
    const factor = direction === 'asc' ? 1 : -1

    return [...filtered].sort((a, b) => {
      const valA = a[key]
      const valB = b[key]

      if (key === 'eid' || key === 'age' || key === 'salary') {
        return ((Number(valA) || 0) - (Number(valB) || 0)) * factor
      }

      return String(valA ?? '').localeCompare(String(valB ?? ''), undefined, {
        sensitivity: 'base',
      }) * factor
    })
  }, [employees, searchQuery, stateFilter, sortConfig])

  function handleSortChange(key) {
    setSortConfig((prev) => {
      if (prev.key === key) {
        return { key, direction: prev.direction === 'asc' ? 'desc' : 'asc' }
      }
      return { key, direction: 'asc' }
    })
  }

  function handleClearFilters() {
    setSearchQuery('')
    setStateFilter('ALL')
  }

  async function handleViewEmployee(eid) {
    setIsLookingUp(true)
    try {
      const record = await getEmployeeById(eid)
      setSelectedEmployee(record)
      setApiStatus('online')
    } catch (err) {
      if (err.isNetworkError) {
        setApiStatus('offline')
        addToast('error', err.message)
      } else {
        addToast('error', `Employee #${eid} was not found.`)
      }
    } finally {
      setIsLookingUp(false)
    }
  }

  async function handleLookupSubmit(event) {
    event.preventDefault()
    const trimmed = lookupId.trim()
    if (!trimmed) return
    const parsedId = Number(trimmed)
    if (!Number.isInteger(parsedId) || parsedId <= 0) {
      addToast('error', 'Enter a valid positive integer Employee ID.')
      return
    }
    await handleViewEmployee(parsedId)
  }

  function openCreateModal() {
    setFormError('')
    setFormModal({ isOpen: true, mode: 'create', employee: null })
  }

  function openEditModal(employee) {
    setFormError('')
    setFormModal({ isOpen: true, mode: 'edit', employee })
  }

  function closeFormModal() {
    setFormModal({ isOpen: false, mode: 'create', employee: null })
    setFormError('')
  }

  async function handleFormSubmit(payload) {
    setIsSubmitting(true)
    setFormError('')
    try {
      if (formModal.mode === 'edit' && formModal.employee) {
        const updated = await updateEmployee(formModal.employee.eid, payload)
        setEmployees((prev) =>
          prev.map((item) => (item.eid === updated.eid ? updated : item)),
        )
        addToast('success', `Updated ${updated.ename} (#${updated.eid}).`)
      } else {
        const created = await createEmployee(payload)
        setEmployees((prev) => [...prev, created])
        addToast('success', `Created ${created.ename} (#${created.eid}).`)
      }
      setApiStatus('online')
      closeFormModal()
    } catch (err) {
      if (err.isNetworkError) setApiStatus('offline')
      setFormError(err.message || 'Unable to save employee record.')
    } finally {
      setIsSubmitting(false)
    }
  }

  async function handleConfirmDelete(employee) {
    setIsDeleting(true)
    try {
      const serverMessage = await deleteEmployee(employee.eid)
      setEmployees((prev) => prev.filter((item) => item.eid !== employee.eid))
      setDeleteTarget(null)
      setApiStatus('online')
      addToast(
        'success',
        typeof serverMessage === 'string' && serverMessage.trim()
          ? serverMessage
          : `Deleted employee #${employee.eid}.`,
      )
    } catch (err) {
      if (err.isNetworkError) setApiStatus('offline')
      addToast('error', err.message || `Failed to delete employee #${employee.eid}.`)
    } finally {
      setIsDeleting(false)
    }
  }

  return (
    <div className="app-shell">
      <HeaderBar
        status={apiStatus}
        isLoading={isLoading}
        onRefresh={fetchEmployees}
        onAddClick={openCreateModal}
      />

      <main className="main-content">
        {loadError && (
          <div className="alert-banner" role="alert">
            <div className="alert-banner-content">
              <AlertCircle size={17} />
              <span>{loadError}</span>
            </div>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={fetchEmployees}
              disabled={isLoading}
            >
              Retry
            </button>
          </div>
        )}

        <StatsGrid employees={employees} />

        <EmployeeTable
          employees={filteredAndSortedEmployees}
          totalCount={employees.length}
          isLoading={isLoading}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          stateFilter={stateFilter}
          onStateFilterChange={setStateFilter}
          availableStates={availableStates}
          sortConfig={sortConfig}
          onSortChange={handleSortChange}
          lookupId={lookupId}
          onLookupIdChange={setLookupId}
          onLookupSubmit={handleLookupSubmit}
          isLookingUp={isLookingUp}
          onView={handleViewEmployee}
          onEdit={openEditModal}
          onDelete={setDeleteTarget}
          onAddClick={openCreateModal}
          onClearFilters={handleClearFilters}
        />
      </main>

      {formModal.isOpen && (
        <EmployeeFormModal
          key={`${formModal.mode}-${formModal.employee?.eid ?? 'new'}`}
          mode={formModal.mode}
          employee={formModal.employee}
          isSubmitting={isSubmitting}
          serverError={formError}
          onClose={closeFormModal}
          onSubmit={handleFormSubmit}
        />
      )}

      <EmployeeDetailModal
        employee={selectedEmployee}
        onClose={() => setSelectedEmployee(null)}
        onEdit={openEditModal}
        onDelete={setDeleteTarget}
      />

      <DeleteConfirmModal
        employee={deleteTarget}
        isDeleting={isDeleting}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleConfirmDelete}
      />

      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
    </div>
  )
}
