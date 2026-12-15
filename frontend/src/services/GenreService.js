import api from './api'

// Utilisation de la syntaxe "const nomFonction = (params) => { ... }"
export const getGenres = () => {
  return api.get('/genres')
}
