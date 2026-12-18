import { useState } from 'react'
import { Clapperboard, Filter, RotateCcw, Search } from 'lucide-react'
import EpisodeCard from '../components/EpisodeCard'
import Pagination from '../components/Pagination'
import { EmptyState, ErrorState, LoadingState, SkeletonGrid } from '../components/FeedbackStates'
import useEpisodes from '../hooks/useEpisodes'

const EMPTY_FILTERS = Object.freeze({})

export default function EpisodesPage() {
  const [page, setPage] = useState(1)
  const [nameInput, setNameInput] = useState('')
  const [codeInput, setCodeInput] = useState('')
  const [filters, setFilters] = useState(EMPTY_FILTERS)
  const { info, results, loading, error } = useEpisodes(page, filters)

  function applyFilters(event) {
    event.preventDefault()
    const nextFilters = { name: nameInput.trim(), episode: codeInput.trim().toUpperCase() }
    Object.keys(nextFilters).forEach((key) => { if (!nextFilters[key]) delete nextFilters[key] })
    setPage(1)
    setFilters(nextFilters)
  }

  function resetFilters() {
    setNameInput('')
    setCodeInput('')
    setPage(1)
    setFilters(EMPTY_FILTERS)
  }

  function retry() {
    setFilters((current) => ({ ...current }))
  }

  const hasFilters = Object.keys(filters).length > 0

  return (
    <>
      <section className="stats-strip">
        <div className="stat-icon stat-icon--purple"><Clapperboard size={19} /></div>
        <div className="stat-copy"><span>EPISÓDIOS INDEXADOS</span><strong>{loading ? '—' : (info?.count ?? 0).toLocaleString('pt-BR')}</strong></div>
        <div className="stat-spacer" />
        <div className="stat-note"><span className="live-dot" /> ARQUIVO EM TEMPO REAL</div>
      </section>

      <section className="filter-panel">
        <div className="filter-heading"><div><Filter size={16} /><strong>Filtrar episódios</strong></div><span>CONSULTA À API</span></div>
        <form className="filter-form episode-filter-form" onSubmit={applyFilters}>
          <label className="search-field"><Search size={17} /><input value={nameInput} onChange={(event) => setNameInput(event.target.value)} placeholder="Buscar por nome do episódio..." aria-label="Buscar episódio por nome" /></label>
          <label className="species-field episode-code-field"><span>Código do episódio</span><input value={codeInput} onChange={(event) => setCodeInput(event.target.value)} placeholder="Ex.: S01E01" /></label>
          <button className="primary-button" type="submit"><Search size={16} /> Buscar</button>
          <button className="reset-button" type="button" onClick={resetFilters} aria-label="Limpar filtros"><RotateCcw size={16} /></button>
        </form>
      </section>

      <section className="results-section">
        <div className="section-heading"><div><span className="section-kicker">TRANSMISSÕES REGISTRADAS</span><h2>Catálogo de episódios</h2></div><span className="results-count">{loading ? 'Consultando...' : `${results.length} ${results.length === 1 ? 'resultado' : 'resultados'} nesta página`}</span></div>
        {loading ? <SkeletonGrid type="episode" count={6} /> : error ? <ErrorState message={error} onRetry={retry} /> : results.length === 0 ? <EmptyState onReset={hasFilters ? resetFilters : undefined} /> : (
          <>
            <div className="results-grid results-grid--episodes">{results.map((episode) => <EpisodeCard key={episode.id} episode={episode} />)}</div>
            <Pagination page={page} pages={info?.pages || 0} onPageChange={setPage} disabled={loading} />
          </>
        )}
        {loading && <LoadingState label="Sincronizando episódios com a API oficial..." />}
      </section>
    </>
  )
}
