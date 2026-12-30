export const categories = ['Wnętrze', 'Meble', 'Sztuka', 'Warsztaty', 'Biżuteria', 'Rzemiosło']

export function portfolioUrl(category, page = 1) {
  const params = new URLSearchParams()
  if (categories.includes(category)) params.set('kategoria', category)
  if (page > 1) params.set('strona', page)
  return '/' + (params.size ? '?' + params : '') + '#portfolio'
}

export function portfolioPage(projects, search) {
  const params = new URLSearchParams(search)
  const filter = params.get('kategoria')
  const category = categories.includes(filter) ? filter : ''
  const filtered = category ? projects.filter(p => p.category === category) : projects
  const perPage = 9
  const count = Math.ceil(filtered.length / perPage)
  const requested = Number(params.get('strona'))
  const page = Number.isSafeInteger(requested) && requested > 0 && requested <= count ? requested : 1
  return { category, count, page, items: filtered.slice((page - 1) * perPage, page * perPage) }
}
