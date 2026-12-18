import { useState } from 'react'
import { Filter, RotateCcw, Search, Users } from 'lucide-react'
import CharacterCard from '../components/CharacterCard'
import Pagination from '../components/Pagination'
import { EmptyState, ErrorState, LoadingState, SkeletonGrid } from '../components/FeedbackStates'
import useCharacters from '../hooks/useCharacters'

const EMPTY_FILTERS = Object.freeze({})

export default function CharactersPage() {
  const [page, setPage] = useState(1)
  const [nameInput, setNameInput] = useState('')
  const [statusInput, setStatusInput] = useState('')
  const [speciesInput, setSpeciesInput] = useState('')
  const [genderInput, setGenderInput] = useState('')
  const [filters, setFilters] = useState(EMPTY_FILTERS)
  const { info, results, loading, error } = useCharacters(page, filters)

  function applyFilters(event) {
    event.preventDefault()
    const nextFilters = {
      name: nameInput.trim(),
      status: statusInput,
      species: speciesInput.trim(),
      gender: genderInput,
    }
    Object.keys(nextFilters).forEach((key) => { if (!nextFilters[key]) delete nextFilters[key] })
    setPage(1)
    setFilters(nextFilters)
  }

  function resetFilters() {
    setNameInput('')
    setStatusInput('')
    setSpeciesInput('')
    setGenderInput('')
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
        <div className="stat-icon"><Users size={19} /></div>
        <div className="stat-copy"><span>PERSONAGENS INDEXADOS</span><strong>{loading ? '—' : (info?.count ?? 0).toLocaleString('pt-BR')}</strong></div>
        <div className="stat-spacer" />
        <div className="stat-note"><span className="live-dot" /> DADOS EM TEMPO REAL</div>
      </section>

      <section className="filter-panel">
        <div className="filter-heading"><div><Filter size={16} /><strong>Filtrar personagens</strong></div><span>CONSULTA À API</span></div>
        <form className="filter-form" onSubmit={applyFilters}>
          <label className="search-field"><Search size={17} /><input value={nameInput} onChange={(event) => setNameInput(event.target.value)} placeholder="Buscar por nome..." aria-label="Buscar personagem por nome" /></label>
          <label className="select-field"><span>Status</span><select value={statusInput} onChange={(event) => setStatusInput(event.target.value)}><option value="">Todos</option><option value="alive">Vivo</option><option value="dead">Morto</option><option value="unknown">Desconhecido</option></select></label>
          <label className="select-field"><span>Gênero</span><select value={genderInput} onChange={(event) => setGenderInput(event.target.value)}><option value="">Todos</option><option value="female">Feminino</option><option value="male">Masculino</option><option value="genderless">Sem gênero</option><option value="unknown">Desconhecido</option></select></label>
          <label className="species-field"><span>Espécie</span><input value={speciesInput} onChange={(event) => setSpeciesInput(event.target.value)} placeholder="Ex.: Human" /></label>
          <button className="primary-button" type="submit"><Search size={16} /> Buscar</button>
          <button className="reset-button" type="button" onClick={resetFilters} aria-label="Limpar filtros"><RotateCcw size={16} /></button>
        </form>
      </section>

      <section className="results-section">
        <div className="section-heading"><div><span className="section-kicker">ARQUIVO DE VIDA</span><h2>Explorar personagens</h2></div><span className="results-count">{loading ? 'Consultando...' : `${results.length} ${results.length === 1 ? 'resultado' : 'resultados'} nesta página`}</span></div>
        {loading ? <SkeletonGrid /> : error ? <ErrorState message={error} onRetry={retry} /> : results.length === 0 ? <EmptyState onReset={hasFilters ? resetFilters : undefined} /> : (
          <>
            <div className="results-grid">{results.map((character) => <CharacterCard key={character.id} character={character} />)}</div>
            <Pagination page={page} pages={info?.pages || 0} onPageChange={setPage} disabled={loading} />
          </>
        )}
        {loading && <LoadingState label="Sincronizando personagens com a API oficial..." />}
      </section>
    </>
  )
}
