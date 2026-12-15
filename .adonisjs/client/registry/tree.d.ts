/* eslint-disable prettier/prettier */
import type { routes } from './index.ts'

export interface ApiDefinition {
  auth: {
    newAccount: {
      store: typeof routes['auth.new_account.store']
    }
    accessTokens: {
      store: typeof routes['auth.access_tokens.store']
    }
  }
  profile: {
    profile: {
      show: typeof routes['profile.profile.show']
    }
    accessTokens: {
      destroy: typeof routes['profile.access_tokens.destroy']
    }
  }
  books: {
    latest: typeof routes['books.latest']
    index: typeof routes['books.index']
    store: typeof routes['books.store']
    show: typeof routes['books.show']
    update: typeof routes['books.update']
    destroy: typeof routes['books.destroy']
    ratings: {
      index: typeof routes['books.ratings.index']
      store: typeof routes['books.ratings.store']
    }
  }
  authors: {
    index: typeof routes['authors.index']
    store: typeof routes['authors.store']
    show: typeof routes['authors.show']
    update: typeof routes['authors.update']
    destroy: typeof routes['authors.destroy']
  }
  genres: {
    index: typeof routes['genres.index']
    store: typeof routes['genres.store']
    show: typeof routes['genres.show']
    update: typeof routes['genres.update']
    destroy: typeof routes['genres.destroy']
  }
  ratings: {
    show: typeof routes['ratings.show']
    update: typeof routes['ratings.update']
    destroy: typeof routes['ratings.destroy']
  }
}
