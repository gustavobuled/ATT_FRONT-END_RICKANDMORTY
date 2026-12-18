import { Menu, Radio } from 'lucide-react'

export default function PageHeader({ title, subtitle, onMenuClick }) {
  return (
    <header className="page-header">
      <div className="page-heading">
        <button className="icon-button mobile-menu-button" onClick={onMenuClick} aria-label="Abrir menu">
          <Menu size={20} />
        </button>
        <div>
          <div className="eyebrow"><span className="eyebrow-line" /> MULTIVERSE DATABASE</div>
          <h1>{title}</h1>
          <p>{subtitle}</p>
        </div>
      </div>
      <div className="connection-pill"><Radio size={14} /><span>API CONECTADA</span><i /></div>
    </header>
  )
}
