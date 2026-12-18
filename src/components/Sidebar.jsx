import { Atom, Clapperboard, Github, Users, X } from 'lucide-react'

export default function Sidebar({ activeView, onNavigate, mobileOpen, onClose }) {
  const items = [
    { id: 'characters', label: 'Personagens', icon: Users },
    { id: 'episodes', label: 'Episódios', icon: Clapperboard },
  ]

  return (
    <>
      {mobileOpen && <button className="sidebar-backdrop" aria-label="Fechar menu" onClick={onClose} />}
      <aside className={`sidebar ${mobileOpen ? 'sidebar--open' : ''}`}>
        <div className="brand-row">
          <div className="brand-mark"><Atom size={23} strokeWidth={2.2} /></div>
          <div className="brand-copy">
            <strong>RICK <span>&</span> MORTY</strong>
            <small>MULTIVERSE EXPLORER</small>
          </div>
          <button className="icon-button sidebar-close" onClick={onClose} aria-label="Fechar menu">
            <X size={19} />
          </button>
        </div>

        <div className="sidebar-label">EXPLORAR</div>
        <nav className="side-nav" aria-label="Navegação principal">
          {items.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              className={`nav-item ${activeView === id ? 'nav-item--active' : ''}`}
              onClick={() => { onNavigate(id); onClose() }}
              aria-current={activeView === id ? 'page' : undefined}
            >
              <Icon size={18} />
              <span>{label}</span>
              {activeView === id && <span className="nav-indicator" />}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="portal-card">
            <span className="portal-orb" />
            <div>
              <strong>Portal dimensional</strong>
              <small>Conexão estabelecida</small>
            </div>
            <span className="online-dot" />
          </div>
          <a className="github-link" href="https://github.com/Danilloschwager/dashboardRickAndMorty" target="_blank" rel="noreferrer">
            <Github size={16} />
            <span>Repositório do projeto</span>
          </a>
          <small className="sidebar-version">FRONTEND PROJECT · 2026</small>
        </div>
      </aside>
    </>
  )
}
