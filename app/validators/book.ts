import vine from '@vinejs/vine'
const currentYear = new Date().getFullYear()
const title = () => vine.string().trim().maxLength(254)
const numberOfPages = () => vine.number().min(1).max(10000)
const summary = () => vine.string().trim().maxLength(1000)
const editorName = () => vine.string().trim().maxLength(50)
const releaseYear = () => vine.number().range([0, currentYear])
const genreId = () => vine.number().exists({ table: 'genres', column: 'id' })
const authorId = () => vine.number().exists({ table: 'authors', column: 'id' })

export const createBookValidator = vine.create({
  title: title(),
  number_of_pages: numberOfPages(),
  summary: summary(),
  editor_name: editorName(),
  release_year: releaseYear(),
  genre_id: genreId(),
  author_id: authorId(),
})

export const updateBookValidator = vine.create({
  title: title().optional(),
  number_of_pages: numberOfPages().optional(),
  summary: summary().optional(),
  editor_name: editorName().optional(),
  release_year: releaseYear().optional(),
  genre_id: genreId().optional(),
  author_id: authorId().optional(),
})
