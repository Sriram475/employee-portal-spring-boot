const numberFormatter = new Intl.NumberFormat('en-IN', {
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
})

export function formatSalary(value) {
  if (value === null || value === undefined || Number.isNaN(Number(value))) {
    return '—'
  }
  return numberFormatter.format(Number(value))
}

export function getInitials(name) {
  if (!name || typeof name !== 'string') return '?'
  const parts = name.trim().split(/\s+/).filter(Boolean)
  if (parts.length === 0) return '?'
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase()
}

export function validateEmployeeForm(values) {
  const errors = {}

  const ename = String(values.ename ?? '').trim()
  const city = String(values.city ?? '').trim()
  const state = String(values.state ?? '').trim()
  const salaryRaw = String(values.salary ?? '').trim()
  const ageRaw = String(values.age ?? '').trim()

  if (!ename) {
    errors.ename = 'Employee name is required.'
  }

  const salary = Number(salaryRaw)
  if (!salaryRaw || !Number.isFinite(salary) || salary < 0) {
    errors.salary = 'Enter a valid non-negative salary.'
  }

  const age = Number(ageRaw)
  if (!ageRaw || !Number.isInteger(age) || age < 1 || age > 120) {
    errors.age = 'Enter a valid whole age between 1 and 120.'
  }

  if (!city) {
    errors.city = 'City is required.'
  }

  if (!state) {
    errors.state = 'State is required.'
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
    payload: {
      ename,
      salary,
      age,
      city,
      state,
    },
  }
}
