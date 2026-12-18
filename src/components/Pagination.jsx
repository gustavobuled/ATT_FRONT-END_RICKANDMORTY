import { ArrowLeft, ArrowRight } from 'lucide-react'

export default function Pagination({ page, pages, onPageChange, disabled = false }) {
  if (!pages || pages <= 1) return null
  return (
    <div className="pagination">
      <button className="pagination-button" onClick={() => onPageChange(page - 1)} disabled={disabled || page <= 1}>
        <ArrowLeft size={16} /><span>Anterior</span>
      </button>
      <div className="pagination-status"><span className="pagination-current">{page}</span><span className="pagination-separator">/</span><span>{pages}</span></div>
      <button className="pagination-button pagination-button--next" onClick={() => onPageChange(page + 1)} disabled={disabled || page >= pages}>
        <span>Próxima</span><ArrowRight size={16} />
      </button>
    </div>
  )
}
