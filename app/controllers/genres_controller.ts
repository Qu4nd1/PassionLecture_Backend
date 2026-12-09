import Genre from '#models/genre'
import { createGenreValidator, updateGenreValidator } from '#validators/genre'
import type { HttpContext } from '@adonisjs/core/http'

export default class GenresController {
  /**
   * Display a list of resource
   */
  async index({ response }: HttpContext) {
    const genres = await Genre.query().orderBy('name')
    return response.ok(genres)
  }

  /**
   * Handle form submission for the create action
   */
  async store({ request, response }: HttpContext) {
    const payload = await request.validateUsing(createGenreValidator)
    const genre = await Genre.create(payload)
    return response.created(genre)
  }

  /**
   * Show individual record
   */
  async show({ params, response }: HttpContext) {
    const genre = await Genre.findOrFail(params.id)
    return response.ok(genre)
  }

  /**
   * Handle form submission for the edit action
   */
  async update({ params, request, response }: HttpContext) {
    const genre = await Genre.findOrFail(params.id)
    const genreId = genre.id
    const payload = await request.validateUsing(updateGenreValidator, {
      meta: { genreId: genreId },
    })
    genre.merge(payload)
    await genre.save()
    return response.ok(genre)
  }

  /**
   * Delete record
   */
  async destroy({ params, response }: HttpContext) {
    const genre = await Genre.findOrFail(params.id)
    const book = await genre.related('books').query().first()
    if (book) {
      return response.conflict({
        errors: [
          {
            message:
              'Cannot delete this genre because books are still linked to it. Delete or reassign these books first.',
          },
        ],
      })
    }
    await genre.delete()
    return response.noContent()
  }
}
