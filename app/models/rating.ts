import { RatingSchema } from '#database/schema'
import { belongsTo } from '@adonisjs/lucid/orm'
import type { BelongsTo } from '@adonisjs/lucid/types/relations'
import User from './user.ts'
import Book from './book.ts'

export default class Rating extends RatingSchema {
  // 1 Rating belongs to 1 User
  @belongsTo(() => User)
  declare user: BelongsTo<typeof User>
  // 1 Rating belongs to 1 Book
  @belongsTo(() => Book)
  declare book: BelongsTo<typeof Book>
}
