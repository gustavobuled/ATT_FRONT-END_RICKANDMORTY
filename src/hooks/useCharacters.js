import { useEffect, useState } from 'react'
import { getCharacters } from '../services/rickAndMortyApi'

export default function useCharacters(page, filters) {
  const [data, setData] = useState({ info: null, results: [] })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()
    setLoading(true)
    setError('')

    getCharacters({ page, filters }, controller.signal)
      .then(setData)
      .catch((requestError) => {
        if (requestError.name !== 'AbortError') {
          setError(requestError.message || 'Ocorreu um erro ao carregar os personagens.')
          setData({ info: null, results: [] })
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false)
      })

    return () => controller.abort()
  }, [page, filters])

  return { ...data, loading, error }
}
