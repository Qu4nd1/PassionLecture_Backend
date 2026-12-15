import vine from '@vinejs/vine'
const currentYear = new Date().getFullYear()
const title = () => vine.string().trim().maxLength(254)
const numberOfPages = () => vine.number().min(1).max(10000)
const summary = () => vine.string().trim().maxLength(1000)
const editorName = () => vine.string().trim().maxLength(50)
const releaseYear = () => vine.number().range([0, currentYear])
const genreId = () => vine.number().exists({ table: 'genres', column: 'id' })
const authorId = () => vine.number().exists({ table: 'authors', column: 'id' })
const coverImage = () =>
  vine
    .string()
    .trim()
    .maxLength(255)
    .regex(/^(https?:\/\/\S+|\/\S+\.(jpe?g|png|webp|gif))$/i)
const extract = () =>
  vine
    .string()
    .trim()
    .maxLength(255)
    .regex(/\.pdf$/i)

export const createBookValidator = vine.create({
  title: title(),
  numberOfPages: numberOfPages(),
  summary: summary(),
  editorName: editorName(),
  releaseYear: releaseYear(),
  genreId: genreId(),
  authorId: authorId(),
  coverImage: coverImage().optional(),
  extract: extract().optional(),
})

export const updateBookValidator = vine.create({
  title: title().optional(),
  numberOfPages: numberOfPages().optional(),
  summary: summary().optional(),
  editorName: editorName().optional(),
  releaseYear: releaseYear().optional(),
  genreId: genreId().optional(),
  authorId: authorId().optional(),
  coverImage: coverImage().optional(),
  extract: extract().optional(),
})
