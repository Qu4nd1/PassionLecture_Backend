/* eslint-disable prettier/prettier */
import type { AdonisEndpoint } from '@tuyau/core/types'
import type { Registry } from './schema.d.ts'
import type { ApiDefinition } from './tree.d.ts'

export type { Route, Path } from './schema.d.ts'

const placeholder: any = {}

const routes = {
  'auth.new_account.store': {
    methods: ["POST"],
    pattern: '/api/v1/auth/signup',
    tokens: [[0,"api"],[0,"v1"],[0,"auth"],[0,"signup"]],
    types: placeholder as Registry['auth.new_account.store']['types'],
  },
  'auth.access_tokens.store': {
    methods: ["POST"],
    pattern: '/api/v1/auth/login',
    tokens: [[0,"api"],[0,"v1"],[0,"auth"],[0,"login"]],
    types: placeholder as Registry['auth.access_tokens.store']['types'],
  },
  'profile.profile.show': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/account/profile',
    tokens: [[0,"api"],[0,"v1"],[0,"account"],[0,"profile"]],
    types: placeholder as Registry['profile.profile.show']['types'],
  },
  'profile.access_tokens.destroy': {
    methods: ["POST"],
    pattern: '/api/v1/account/logout',
    tokens: [[0,"api"],[0,"v1"],[0,"account"],[0,"logout"]],
    types: placeholder as Registry['profile.access_tokens.destroy']['types'],
  },
  'books.latest': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/books/latest',
    tokens: [[0,"api"],[0,"v1"],[0,"books"],[0,"latest"]],
    types: placeholder as Registry['books.latest']['types'],
  },
  'books.index': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/books',
    tokens: [[0,"api"],[0,"v1"],[0,"books"]],
    types: placeholder as Registry['books.index']['types'],
  },
  'books.store': {
    methods: ["POST"],
    pattern: '/api/v1/books',
    tokens: [[0,"api"],[0,"v1"],[0,"books"]],
    types: placeholder as Registry['books.store']['types'],
  },
  'books.show': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/books/:id',
    tokens: [[0,"api"],[0,"v1"],[0,"books"],[1,"id"]],
    types: placeholder as Registry['books.show']['types'],
  },
  'books.update': {
    methods: ["PUT","PATCH"],
    pattern: '/api/v1/books/:id',
    tokens: [[0,"api"],[0,"v1"],[0,"books"],[1,"id"]],
    types: placeholder as Registry['books.update']['types'],
  },
  'books.destroy': {
    methods: ["DELETE"],
    pattern: '/api/v1/books/:id',
    tokens: [[0,"api"],[0,"v1"],[0,"books"],[1,"id"]],
    types: placeholder as Registry['books.destroy']['types'],
  },
  'authors.index': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/authors',
    tokens: [[0,"api"],[0,"v1"],[0,"authors"]],
    types: placeholder as Registry['authors.index']['types'],
  },
  'authors.store': {
    methods: ["POST"],
    pattern: '/api/v1/authors',
    tokens: [[0,"api"],[0,"v1"],[0,"authors"]],
    types: placeholder as Registry['authors.store']['types'],
  },
  'authors.show': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/authors/:id',
    tokens: [[0,"api"],[0,"v1"],[0,"authors"],[1,"id"]],
    types: placeholder as Registry['authors.show']['types'],
  },
  'authors.update': {
    methods: ["PUT","PATCH"],
    pattern: '/api/v1/authors/:id',
    tokens: [[0,"api"],[0,"v1"],[0,"authors"],[1,"id"]],
    types: placeholder as Registry['authors.update']['types'],
  },
  'authors.destroy': {
    methods: ["DELETE"],
    pattern: '/api/v1/authors/:id',
    tokens: [[0,"api"],[0,"v1"],[0,"authors"],[1,"id"]],
    types: placeholder as Registry['authors.destroy']['types'],
  },
  'genres.index': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/genres',
    tokens: [[0,"api"],[0,"v1"],[0,"genres"]],
    types: placeholder as Registry['genres.index']['types'],
  },
  'genres.store': {
    methods: ["POST"],
    pattern: '/api/v1/genres',
    tokens: [[0,"api"],[0,"v1"],[0,"genres"]],
    types: placeholder as Registry['genres.store']['types'],
  },
  'genres.show': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/genres/:id',
    tokens: [[0,"api"],[0,"v1"],[0,"genres"],[1,"id"]],
    types: placeholder as Registry['genres.show']['types'],
  },
  'genres.update': {
    methods: ["PUT","PATCH"],
    pattern: '/api/v1/genres/:id',
    tokens: [[0,"api"],[0,"v1"],[0,"genres"],[1,"id"]],
    types: placeholder as Registry['genres.update']['types'],
  },
  'genres.destroy': {
    methods: ["DELETE"],
    pattern: '/api/v1/genres/:id',
    tokens: [[0,"api"],[0,"v1"],[0,"genres"],[1,"id"]],
    types: placeholder as Registry['genres.destroy']['types'],
  },
  'books.ratings.index': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/books/:book_id/ratings',
    tokens: [[0,"api"],[0,"v1"],[0,"books"],[1,"book_id"],[0,"ratings"]],
    types: placeholder as Registry['books.ratings.index']['types'],
  },
  'books.ratings.store': {
    methods: ["POST"],
    pattern: '/api/v1/books/:book_id/ratings',
    tokens: [[0,"api"],[0,"v1"],[0,"books"],[1,"book_id"],[0,"ratings"]],
    types: placeholder as Registry['books.ratings.store']['types'],
  },
  'ratings.show': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/ratings/:id',
    tokens: [[0,"api"],[0,"v1"],[0,"ratings"],[1,"id"]],
    types: placeholder as Registry['ratings.show']['types'],
  },
  'ratings.update': {
    methods: ["PUT","PATCH"],
    pattern: '/api/v1/ratings/:id',
    tokens: [[0,"api"],[0,"v1"],[0,"ratings"],[1,"id"]],
    types: placeholder as Registry['ratings.update']['types'],
  },
  'ratings.destroy': {
    methods: ["DELETE"],
    pattern: '/api/v1/ratings/:id',
    tokens: [[0,"api"],[0,"v1"],[0,"ratings"],[1,"id"]],
    types: placeholder as Registry['ratings.destroy']['types'],
  },
} as const satisfies Record<string, AdonisEndpoint>

export { routes }

export const registry = {
  routes,
  $tree: {} as ApiDefinition,
}

declare module '@tuyau/core/types' {
  export interface UserRegistry {
    routes: typeof routes
    $tree: ApiDefinition
  }
}
