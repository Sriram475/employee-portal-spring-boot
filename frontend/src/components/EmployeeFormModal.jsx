import { useEffect, useState } from 'react'
import { X } from 'lucide-react'
import { validateEmployeeForm } from '../utils/formatters'

const EMPTY_FORM = {
  ename: '',
  age: '',
  salary: '',
  city: '',
  state: '',
}

function getInitialValues(mode, employee) {
  if (mode === 'edit' && employee) {
    return {
      ename: employee.ename ?? '',
      age: employee.age !== null && employee.age !== undefined ? String(employee.age) : '',
      salary:
        employee.salary !== null && employee.salary !== undefined ? String(employee.salary) : '',
      city: employee.city ?? '',
      state: employee.state ?? '',
    }
  }
  return EMPTY_FORM
}

export function EmployeeFormModal({
  mode,
  employee,
  isSubmitting,
  serverError,
  onClose,
  onSubmit,
}) {
  const [values, setValues] = useState(() => getInitialValues(mode, employee))
  const [errors, setErrors] = useState({})

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape' && !isSubmitting) {
        onClose()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isSubmitting, onClose])

  const isEdit = mode === 'edit'

  function handleChange(field, value) {
    setValues((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev }
        delete next[field]
        return next
      })
    }
  }

  function handleSubmit(event) {
    event.preventDefault()
    const result = validateEmployeeForm(values)
    if (!result.isValid) {
      setErrors(result.errors)
      return
    }
    onSubmit(result.payload)
  }

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="emp-form-title"
      onClick={(e) => {
        if (e.target === e.currentTarget && !isSubmitting) onClose()
      }}
    >
      <div className="modal-card">
        <div className="modal-header">
          <h2 id="emp-form-title" className="modal-title">
            {isEdit ? 'Edit Employee' : 'Add New Employee'}
            {isEdit && employee?.eid && <span className="mono-id">#{employee.eid}</span>}
          </h2>
          <button
            type="button"
            className="btn-icon"
            onClick={onClose}
            disabled={isSubmitting}
            aria-label="Close modal"
          >
            <X size={16} />
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          <div className="modal-body">
            {serverError && <div className="form-error-box">{serverError}</div>}

            <div className="form-grid">
              <div className="field full">
                <label className="field-label" htmlFor="emp-ename">
                  Full Name
                </label>
                <input
                  id="emp-ename"
                  type="text"
                  className={`input ${errors.ename ? 'has-error' : ''}`}
                  placeholder="e.g. Sriram Kumar"
                  value={values.ename}
                  onChange={(e) => handleChange('ename', e.target.value)}
                  autoFocus
                  disabled={isSubmitting}
                />
                {errors.ename && <span className="field-error">{errors.ename}</span>}
              </div>

              <div className="field">
                <label className="field-label" htmlFor="emp-age">
                  Age
                </label>
                <input
                  id="emp-age"
                  type="number"
                  min="1"
                  max="120"
                  step="1"
                  className={`input ${errors.age ? 'has-error' : ''}`}
                  placeholder="e.g. 24"
                  value={values.age}
                  onChange={(e) => handleChange('age', e.target.value)}
                  disabled={isSubmitting}
                />
                {errors.age && <span className="field-error">{errors.age}</span>}
              </div>

              <div className="field">
                <label className="field-label" htmlFor="emp-salary">
                  Salary
                </label>
                <input
                  id="emp-salary"
                  type="number"
                  min="0"
                  step="any"
                  className={`input ${errors.salary ? 'has-error' : ''}`}
                  placeholder="e.g. 50000"
                  value={values.salary}
                  onChange={(e) => handleChange('salary', e.target.value)}
                  disabled={isSubmitting}
                />
                {errors.salary && <span className="field-error">{errors.salary}</span>}
              </div>

              <div className="field">
                <label className="field-label" htmlFor="emp-city">
                  City
                </label>
                <input
                  id="emp-city"
                  type="text"
                  className={`input ${errors.city ? 'has-error' : ''}`}
                  placeholder="e.g. Hyderabad"
                  value={values.city}
                  onChange={(e) => handleChange('city', e.target.value)}
                  disabled={isSubmitting}
                />
                {errors.city && <span className="field-error">{errors.city}</span>}
              </div>

              <div className="field">
                <label className="field-label" htmlFor="emp-state">
                  State
                </label>
                <input
                  id="emp-state"
                  type="text"
                  className={`input ${errors.state ? 'has-error' : ''}`}
                  placeholder="e.g. Telangana"
                  value={values.state}
                  onChange={(e) => handleChange('state', e.target.value)}
                  disabled={isSubmitting}
                />
                {errors.state && <span className="field-error">{errors.state}</span>}
              </div>
            </div>
          </div>

          <div className="modal-footer">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onClose}
              disabled={isSubmitting}
            >
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
              {isSubmitting
                ? isEdit
                  ? 'Saving...'
                  : 'Creating...'
                : isEdit
                  ? 'Save Changes'
                  : 'Create Employee'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
