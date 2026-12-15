import { UserSchema } from '#database/schema'
import hash from '@adonisjs/core/services/hash'
import { compose } from '@adonisjs/core/helpers'
import { withAuthFinder } from '@adonisjs/auth/mixins/lucid'
import { type AccessToken, DbAccessTokensProvider } from '@adonisjs/auth/access_tokens'
import { manyToMany, hasMany } from '@adonisjs/lucid/orm'
import type { ManyToMany, HasMany } from '@adonisjs/lucid/types/relations'
import Book from './book.ts'
import Rating from './rating.ts'

export default class User extends compose(UserSchema, withAuthFinder(hash)) {
  static accessTokens = DbAccessTokensProvider.forModel(User)
  declare currentAccessToken?: AccessToken
  // 1 User has many Book
  @hasMany(() => Book)
  declare books: HasMany<typeof Book>
  // 1 User has many Rating
  @hasMany(() => Rating)
  declare ratings: HasMany<typeof Rating>
  // 1 User has many Book (rated), through the ratings pivot table
  @manyToMany(() => Book, {
    pivotTable: 'ratings',
    pivotColumns: ['rating', 'comment'],
    pivotTimestamps: true,
  })
  declare ratedBooks: ManyToMany<typeof Book>

  get initials() {
    const [first, last] = this.fullName ? this.fullName.split(' ') : this.email.split('@')
    if (first && last) {
      return `${first.charAt(0)}${last.charAt(0)}`.toUpperCase()
    }
    return `${first.slice(0, 2)}`.toUpperCase()
  }
}
