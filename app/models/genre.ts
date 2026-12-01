import { GenreSchema } from '#database/schema'
import { hasMany } from '@adonisjs/lucid/orm'
import type { HasMany } from '@adonisjs/lucid/types/relations'
import Book from './book.ts'

export default class Genre extends GenreSchema {
  // 1 Genre has many Book
  @hasMany(() => Book)
  declare books: HasMany<typeof Book>
}
