import { Calendar, IndianRupee, MapPin, Users } from 'lucide-react'
import { formatSalary } from '../utils/formatters'

export function StatsGrid({ employees }) {
  const total = employees.length
  const totalSalary = employees.reduce((sum, emp) => sum + (Number(emp.salary) || 0), 0)
  const avgSalary = total > 0 ? totalSalary / total : null
  const avgAge =
    total > 0
      ? employees.reduce((sum, emp) => sum + (Number(emp.age) || 0), 0) / total
      : null

  const uniqueCities = new Set(
    employees.map((e) => `${(e.city || '').trim().toLowerCase()}|${(e.state || '').trim().toLowerCase()}`).filter((v) => v !== '|'),
  ).size
  const uniqueStates = new Set(
    employees.map((e) => (e.state || '').trim().toLowerCase()).filter(Boolean),
  ).size

  const cards = [
    {
      label: 'Total Employees',
      value: String(total),
      caption: total === 1 ? '1 active record' : `${total} active records`,
      icon: Users,
    },
    {
      label: 'Average Salary',
      value: avgSalary !== null ? formatSalary(Math.round(avgSalary)) : '—',
      caption: total > 0 ? `Total payroll ${formatSalary(totalSalary)}` : 'No salary data',
      icon: IndianRupee,
    },
    {
      label: 'Average Age',
      value: avgAge !== null ? `${avgAge.toFixed(1)} yrs` : '—',
      caption: total > 0 ? 'Across all staff' : 'No age data',
      icon: Calendar,
    },
    {
      label: 'Locations',
      value: String(uniqueCities),
      caption: uniqueStates === 1 ? '1 state represented' : `${uniqueStates} states represented`,
      icon: MapPin,
    },
  ]

  return (
    <section className="stats-grid" aria-label="Employee metrics summary">
      {cards.map((card) => {
        const Icon = card.icon
        return (
          <article key={card.label} className="stat-card">
            <div>
              <p className="stat-label">{card.label}</p>
              <p className="stat-value">{card.value}</p>
              <p className="stat-caption">{card.caption}</p>
            </div>
            <div className="stat-icon" aria-hidden="true">
              <Icon size={18} />
            </div>
          </article>
        )
      })}
    </section>
  )
}
