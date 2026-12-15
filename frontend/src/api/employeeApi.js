const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL ?? '').replace(/\/$/, '')

/**
 * Custom error class preserving HTTP status and backend response details.
 */
export class ApiError extends Error {
  constructor(message, { status = 0, isNetworkError = false } = {}) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.isNetworkError = isNetworkError
  }
}

async function parseErrorMessage(response) {
  const contentType = response.headers.get('content-type') || ''
  try {
    if (contentType.includes('application/json')) {
      const body = await response.json()
      if (body?.message && body.message !== 'No message available') {
        return body.message
      }
      if (body?.error) {
        return `${body.error} (${response.status})`
      }
    }
    const text = await response.text()
    if (text) return text
  } catch {
    // Fallback to HTTP status text below
  }
  return `Request failed with status ${response.status}`
}

async function request(path, options = {}) {
  const url = `${API_BASE_URL}${path}`
  let response

  try {
    response = await fetch(url, {
      ...options,
      headers: {
        ...(options.body ? { 'Content-Type': 'application/json' } : {}),
        ...options.headers,
      },
    })
  } catch {
    throw new ApiError(
      'Unable to reach the Employee Portal backend. Verify Spring Boot is running on port 9000.',
      { status: 0, isNetworkError: true },
    )
  }

  if (!response.ok) {
    const message = await parseErrorMessage(response)
    throw new ApiError(message, { status: response.status })
  }

  const contentType = response.headers.get('content-type') || ''
  if (contentType.includes('application/json')) {
    return response.json()
  }
  return response.text()
}

/**
 * Fetch all employee records (GET /getEmpList).
 */
export function getAllEmployees() {
  return request('/getEmpList')
}

/**
 * Fetch a single employee by ID (GET /getEmp/{eid}).
 */
export function getEmployeeById(eid) {
  return request(`/getEmp/${encodeURIComponent(eid)}`)
}

/**
 * Create a new employee (POST /createEmp).
 */
export function createEmployee(employee) {
  return request('/createEmp', {
    method: 'POST',
    body: JSON.stringify(employee),
  })
}

/**
 * Update an existing employee by ID (PUT /updateEmp/{eid}).
 */
export function updateEmployee(eid, employee) {
  return request(`/updateEmp/${encodeURIComponent(eid)}`, {
    method: 'PUT',
    body: JSON.stringify(employee),
  })
}

/**
 * Delete an employee by ID (DELETE /delEmp/{eid}).
 */
export function deleteEmployee(eid) {
  return request(`/delEmp/${encodeURIComponent(eid)}`, {
    method: 'DELETE',
  })
}
