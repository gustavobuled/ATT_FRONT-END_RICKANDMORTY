import { useState } from 'react'
import { Sparkles } from 'lucide-react'
import Sidebar from './components/Sidebar'
import PageHeader from './components/PageHeader'
import CharactersPage from './pages/CharactersPage'
import EpisodesPage from './pages/EpisodesPage'

const PAGE_CONTENT = {
  characters: {
    title: 'Personagens',
    subtitle: 'Explore as formas de vida conhecidas — e desconhecidas — do multiverso.',
  },
  episodes: {
    title: 'Episódios',
    subtitle: 'Reviva as aventuras e registre cada transmissão interdimensional.',
  },
}

export default function App() {
  const [activeView, setActiveView] = useState('characters')
  const [mobileOpen, setMobileOpen] = useState(false)
  const page = PAGE_CONTENT[activeView]

  return (
    <div className="app-shell">
      <Sidebar
        activeView={activeView}
        onNavigate={setActiveView}
        mobileOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
      />
      <main className="main-content">
        <div className="main-inner">
          <PageHeader title={page.title} subtitle={page.subtitle} onMenuClick={() => setMobileOpen(true)} />
          <div className="welcome-line"><Sparkles size={14} /><span>Bem-vindo ao centro de exploração dimensional</span><span className="welcome-divider" /> <span className="welcome-code">RMX-PORTAL / 001</span></div>
          {activeView === 'characters' ? <CharactersPage key="characters" /> : <EpisodesPage key="episodes" />}
          <footer className="app-footer"><span>RICK & MORTY · MULTIVERSE EXPLORER</span><span>Dados fornecidos pela <a href="https://rickandmortyapi.com/" target="_blank" rel="noreferrer">Rick and Morty API</a></span></footer>
        </div>
      </main>
    </div>
  )
}
