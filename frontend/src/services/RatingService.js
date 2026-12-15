import api from './api'

export function getRatings() {
  return api.get('/books/${id}/ratings')
}
export function getRatingsFromBook(bookId) {
  return api.get(`/books/${bookId}/ratings`)
}
export function addRating(rating) {
  return api.post('/ratings', rating)
}
