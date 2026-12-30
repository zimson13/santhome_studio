import test from 'node:test'
import assert from 'node:assert/strict'
import { portfolioPage, portfolioUrl } from './portfolio.js'
import { fetchProject, imageUrl } from './sanity.js'

const projects = Array.from({ length: 20 }, (_, id) => ({
  id,
  category: id % 2 === 0 ? 'Wnętrze' : 'Sztuka',
}))

test('Pełna lista i stronicowanie po dziewięć projektów', () => {
  const first = portfolioPage(projects, '')
  assert.equal(first.count, 3)
  assert.equal(first.items.length, 9)
  assert.deepEqual(portfolioPage(projects, '?strona=3').items, projects.slice(18))
})

test('Adres powrotu zachowuje polskie znaki, kategorię i stronę', () => {
  const url = new URL(portfolioUrl('Wnętrze', 2), 'https://santhomestudio.pl')
  assert.equal(url.hash, '#portfolio')
  const result = portfolioPage(projects, url.search)
  assert.equal(result.category, 'Wnętrze')
  assert.equal(result.count, 2)
  assert.deepEqual(result.items, [projects[18]])
  assert.equal(portfolioUrl('Sztuka'), '/?kategoria=Sztuka#portfolio')
})

test('Brak projektów w kategorii daje pustą listę', () => {
  assert.deepEqual(portfolioPage(projects, '?kategoria=Meble').items, [])
})

test('Nieznana kategoria i niepoprawne strony wracają do pierwszej strony', () => {
  for (const page of ['0', '-1', '1.2', 'abc', '9999']) {
    assert.deepEqual(portfolioPage(projects, '?kategoria=abc&strona=' + page), portfolioPage(projects, ''))
  }
})

test('Niepoprawne ID oraz brak lub uszkodzenie referencji zdjęcia', async () => {
  assert.equal(await fetchProject('zły/id'), null)
  assert.equal(imageUrl(null, 640), null)
  assert.equal(imageUrl({ asset: { _ref: 'niepoprawna' } }, 640), null)
})
