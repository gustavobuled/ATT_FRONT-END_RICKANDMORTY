import { AlertTriangle, LoaderCircle, Search, WifiOff } from 'lucide-react'

export function LoadingState({ label = 'Acessando banco de dados dimensional...' }) {
  return (
    <div className="feedback-state">
      <LoaderCircle className="loading-spinner" size={30} />
      <strong>Carregando informações</strong>
      <p>{label}</p>
    </div>
  )
}

export function EmptyState({ onReset }) {
  return (
    <div className="feedback-state">
      <div className="feedback-icon"><Search size={25} /></div>
      <strong>Nenhum resultado encontrado</strong>
      <p>Tente mudar os termos da busca ou remover alguns filtros.</p>
      {onReset && <button className="text-button" onClick={onReset}>Limpar filtros</button>}
    </div>
  )
}

export function ErrorState({ message, onRetry }) {
  return (
    <div className="feedback-state feedback-state--error">
      <div className="feedback-icon feedback-icon--error"><WifiOff size={25} /></div>
      <strong>Falha na conexão dimensional</strong>
      <p>{message || 'Não foi possível consultar a Rick and Morty API. Verifique sua conexão com a internet.'}</p>
      {onRetry && <button className="retry-button" onClick={onRetry}><AlertTriangle size={15} /> Tentar novamente</button>}
    </div>
  )
}

export function SkeletonGrid({ count = 8, type = 'character' }) {
  return (
    <div className={`results-grid ${type === 'episode' ? 'results-grid--episodes' : ''}`} aria-label="Carregando resultados">
      {Array.from({ length: count }, (_, index) => (
        <div className={`skeleton-card ${type === 'episode' ? 'skeleton-card--episode' : ''}`} key={index}>
          <div className="skeleton skeleton-image" />
          <div className="skeleton-body"><div className="skeleton skeleton-line skeleton-line--wide" /><div className="skeleton skeleton-line" /><div className="skeleton skeleton-line skeleton-line--short" /></div>
        </div>
      ))}
    </div>
  )
}
