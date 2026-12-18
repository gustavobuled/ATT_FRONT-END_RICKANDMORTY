import { CalendarDays, Clapperboard } from 'lucide-react'

function getEpisodeParts(code = '') {
  const match = code.match(/^S(\d+)E(\d+)$/i)
  if (!match) return null
  return { season: Number(match[1]), number: Number(match[2]) }
}

function formatAirDate(value) {
  if (!value) return 'Data não informada'
  const parsed = new Date(value)
  if (Number.isNaN(parsed.getTime())) return value
  return parsed.toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric', timeZone: 'UTC' })
}

export default function EpisodeCard({ episode }) {
  const parts = getEpisodeParts(episode.episode)
  return (
    <article className="episode-card">
      <div className="episode-art">
        <div className="episode-art-grid" />
        <span className="episode-orbit episode-orbit--one" />
        <span className="episode-orbit episode-orbit--two" />
        <div className="episode-art-icon"><Clapperboard size={29} /></div>
        <span className="episode-code">{episode.episode}</span>
      </div>
      <div className="episode-content">
        <div className="episode-kicker">{parts ? `TEMPORADA ${String(parts.season).padStart(2, '0')} · EPISÓDIO ${String(parts.number).padStart(2, '0')}` : 'REGISTRO DE EPISÓDIO'}</div>
        <h3>{episode.name}</h3>
        <div className="episode-date"><CalendarDays size={15} /><span>{formatAirDate(episode.air_date)}</span></div>
        <div className="episode-footer"><span>ARQUIVO MULTIVERSAL</span><span className="episode-number">#{episode.id}</span></div>
      </div>
    </article>
  )
}
