import { createClient } from '@sanity/client'
import { createImageUrlBuilder } from '@sanity/image-url'

const client = createClient({
  projectId: 'iw32wo7k',
  dataset: 'production',
  useCdn: true,
  apiVersion: '2023-05-03',
  perspective: 'published',
  timeout: 10000,
  maxRetries: 1,
})

const builder = createImageUrlBuilder(client)
const fields = `{_id, title, category, description, mainImage{asset{_ref}, crop, hotspot, alt}}`
const listQuery = `*[_type == "project"] | order(title asc, _id asc) ${fields}`
const detailQuery = `*[_type == "project" && _id == $id][0] ${fields}`

function projectData(item) {
  return {
    id: item._id,
    title: typeof item.title === 'string' ? item.title : 'Projekt',
    category: typeof item.category === 'string' ? item.category : '',
    description: typeof item.description === 'string' ? item.description : '',
    image: item.mainImage,
  }
}

export async function fetchProjects(signal) {
  const items = await client.fetch(listQuery, {}, { signal })
  return items.map(projectData)
}

export async function fetchProject(id, signal) {
  if (!/^[\w-][\w.-]{0,127}$/.test(id)) return null
  const project = await client.fetch(detailQuery, { id }, { signal })
  return project && projectData(project)
}

export function imageUrl(image, width, thumbnail) {
  if (!image?.asset?._ref) return null
  try {
    let source = builder.image(image).width(width).auto('format').quality(82)
    if (thumbnail) source = source.height(Math.round(width * 0.78)).fit('crop')
    return source.url()
  } catch {
    // Niepoprawna referencja zdjęcia nie powinna blokować całej galerii.
    return null
  }
}
