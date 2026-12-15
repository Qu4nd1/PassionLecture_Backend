import api from './api'

// Utilisation de la syntaxe "const nomFonction = (params) => { ... }"
export const getBooks = (search) => {
  return api.get('/books', { params: { search } })
}
export const getMyBooks = () => {
  return api.get('/books')
}

export const getBook = (id) => {
  return api.get(`/books/${id}`)
}
export const deleteMyBook = (id) => {
  return api.delete(`/books/${id}`)
}

//fonction de update des informations du livre
export const updateBook = (id, bookData) => {
  return api.put(`/books/${id}`, bookData)
}

export const addBook = (book) => {
  return api.post('/books', book)
}

export const getLatestBooks = () => {
  return api.get('/books/latest')
}
