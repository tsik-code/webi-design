import { Link } from 'react-router'

export function EmptyState({ title, text, action }) {
  return (
    <section className="empty">
      <h1>{title}</h1>
      {text ? <p>{text}</p> : null}
      {action ? <Link to={action.to}>{action.label}</Link> : null}
    </section>
  )
}
