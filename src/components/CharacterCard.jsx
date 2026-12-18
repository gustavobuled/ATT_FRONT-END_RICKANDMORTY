import { MapPin, Navigation2 } from 'lucide-react'

const statusLabels = { Alive: 'Vivo', Dead: 'Morto', unknown: 'Desconhecido' }
const statusClasses = { Alive: 'alive', Dead: 'dead', unknown: 'unknown' }

export default function CharacterCard({ character }) {
  const status = character.status || 'unknown'
  return (
    <article className="character-card">
      <div className="character-image-wrap">
        <img src={character.image} alt={character.name} loading="lazy" />
        <span className={`status-pill status-pill--${statusClasses[status] || 'unknown'}`}>
          <i />{statusLabels[status] || status}
        </span>
        <span className="character-id">ID / {String(character.id).padStart(3, '0')}</span>
      </div>
      <div className="character-content">
        <div className="character-title-row">
          <h3 title={character.name}>{character.name}</h3>
          <span className="character-gender">{character.gender === 'Male' ? '♂' : character.gender === 'Female' ? '♀' : '◈'}</span>
        </div>
        <p className="character-species">{character.species}{character.type ? ` · ${character.type}` : ''}</p>
        <div className="character-divider" />
        <div className="character-meta">
          <div><MapPin size={14} /><span><small>ORIGEM</small>{character.origin?.name || 'Desconhecida'}</span></div>
          <div><Navigation2 size={14} /><span><small>LOCALIZAÇÃO ATUAL</small>{character.location?.name || 'Desconhecida'}</span></div>
        </div>
      </div>
    </article>
  )
}
