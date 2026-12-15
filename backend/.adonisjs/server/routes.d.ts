import '@adonisjs/core/types/http'

type ParamValue = string | number | bigint | boolean

export type ScannedRoutes = {
  ALL: {
    'auth.new_account.store': { paramsTuple?: []; params?: {} }
    'auth.access_tokens.store': { paramsTuple?: []; params?: {} }
    'profile.profile.show': { paramsTuple?: []; params?: {} }
    'profile.access_tokens.destroy': { paramsTuple?: []; params?: {} }
    'books.latest': { paramsTuple?: []; params?: {} }
    'books.index': { paramsTuple?: []; params?: {} }
    'books.store': { paramsTuple?: []; params?: {} }
    'books.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'books.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'books.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'authors.index': { paramsTuple?: []; params?: {} }
    'authors.store': { paramsTuple?: []; params?: {} }
    'authors.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'authors.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'authors.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'genres.index': { paramsTuple?: []; params?: {} }
    'genres.store': { paramsTuple?: []; params?: {} }
    'genres.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'genres.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'genres.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'books.ratings.index': { paramsTuple: [ParamValue]; params: {'book_id': ParamValue} }
    'books.ratings.store': { paramsTuple: [ParamValue]; params: {'book_id': ParamValue} }
    'ratings.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'ratings.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'ratings.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
  }
  GET: {
    'profile.profile.show': { paramsTuple?: []; params?: {} }
    'books.latest': { paramsTuple?: []; params?: {} }
    'books.index': { paramsTuple?: []; params?: {} }
    'books.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'authors.index': { paramsTuple?: []; params?: {} }
    'authors.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'genres.index': { paramsTuple?: []; params?: {} }
    'genres.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'books.ratings.index': { paramsTuple: [ParamValue]; params: {'book_id': ParamValue} }
    'ratings.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
  }
  HEAD: {
    'profile.profile.show': { paramsTuple?: []; params?: {} }
    'books.latest': { paramsTuple?: []; params?: {} }
    'books.index': { paramsTuple?: []; params?: {} }
    'books.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'authors.index': { paramsTuple?: []; params?: {} }
    'authors.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'genres.index': { paramsTuple?: []; params?: {} }
    'genres.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'books.ratings.index': { paramsTuple: [ParamValue]; params: {'book_id': ParamValue} }
    'ratings.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
  }
  POST: {
    'auth.new_account.store': { paramsTuple?: []; params?: {} }
    'auth.access_tokens.store': { paramsTuple?: []; params?: {} }
    'profile.access_tokens.destroy': { paramsTuple?: []; params?: {} }
    'books.store': { paramsTuple?: []; params?: {} }
    'authors.store': { paramsTuple?: []; params?: {} }
    'genres.store': { paramsTuple?: []; params?: {} }
    'books.ratings.store': { paramsTuple: [ParamValue]; params: {'book_id': ParamValue} }
  }
  PUT: {
    'books.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'authors.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'genres.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'ratings.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
  }
  PATCH: {
    'books.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'authors.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'genres.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'ratings.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
  }
  DELETE: {
    'books.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'authors.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'genres.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'ratings.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
  }
}
declare module '@adonisjs/core/types/http' {
  export interface RoutesList extends ScannedRoutes {}
}