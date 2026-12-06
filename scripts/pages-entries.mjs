import { copyFile, mkdir } from 'node:fs/promises'
import { journalEntries } from '../src/data/journal.ts'
import { projects } from '../src/data/projects.ts'

function detailPath(section, slug) {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
    throw new Error(`Invalid Pages slug for ${section}: ${slug}`)
  }
  return `${section}/${slug}`
}

const dist = new URL('../dist/', import.meta.url)
const index = new URL('index.html', dist)
const routes = [
  'about', 'gallery', 'universe', 'projects', 'journal',
  ...projects.map(({ slug }) => detailPath('projects', slug)),
  ...journalEntries.map(({ id }) => detailPath('journal', id)),
]

// Give each known route a real file so GitHub Pages can serve direct requests.
for (const route of routes) {
  const directory = new URL(`${route}/`, dist)
  await mkdir(directory, { recursive: true })
  await copyFile(index, new URL('index.html', directory))
}
