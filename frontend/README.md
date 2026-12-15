# Employee Portal — Vite Frontend

React + Vite frontend for the `empportal` Spring Boot REST API (`http://localhost:9000`).

## Supported Backend Endpoints (Unchanged)

| Action | Method | Endpoint |
|---|---|---|
| List all employees | `GET` | `/getEmpList` |
| Get employee by ID | `GET` | `/getEmp/{eid}` |
| Create employee | `POST` | `/createEmp` |
| Update employee | `PUT` | `/updateEmp/{eid}` |
| Delete employee | `DELETE` | `/delEmp/{eid}` |

## Running Locally

1. Start the Spring Boot backend (`empportal` on port `9000`).
2. Start the Vite development server:

```bash
cd frontend
npm install
npm run dev
```

Vite proxies `/getEmpList`, `/getEmp`, `/createEmp`, `/updateEmp`, and `/delEmp` to `http://localhost:9000` by default (configurable via `VITE_BACKEND_URL`).
