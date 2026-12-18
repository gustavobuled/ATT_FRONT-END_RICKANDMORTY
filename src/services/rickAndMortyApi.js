const API_BASE_URL = 'https://rickandmortyapi.com/api'

async function request(resource, params = {}, signal) {
  const url = new URL(`${API_BASE_URL}/${resource}`)

  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && String(value).trim() !== '') {
      url.searchParams.set(key, String(value).trim())
    }
  })

  const response = await fetch(url, { signal })

  // A API responde 404 quando nenhum resultado corresponde aos filtros.
  if (response.status === 404) {
    return { info: { count: 0, pages: 0, next: null, prev: null }, results: [] }
  }

  if (!response.ok) {
    throw new Error(`Não foi possível consultar a API (HTTP ${response.status}).`)
  }

  const data = await response.json()

  if (!data || !Array.isArray(data.results)) {
    throw new Error('A API retornou uma resposta em formato inesperado.')
  }

  return data
}

export function getCharacters({ page = 1, filters = {} } = {}, signal) {
  return request('character', { page, ...filters }, signal)
}

export function getEpisodes({ page = 1, filters = {} } = {}, signal) {
  return request('episode', { page, ...filters }, signal)
}

export const RICK_AND_MORTY_API = API_BASE_URL
