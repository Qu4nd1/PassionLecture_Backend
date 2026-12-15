import Author from '#models/author'
import { createAuthorValidator, updateAuthorValidator } from '#validators/author'
import type { HttpContext } from '@adonisjs/core/http'

export default class AuthorsController {
  /**
   * Display a list of resource
   */
  async index({ response }: HttpContext) {
    const authors = await Author.query().orderBy('lastname').orderBy('firstname')
    return response.ok(authors)
  }

  /**
   * Handle form submission for the create action
   */
  async store({ request, response }: HttpContext) {
    const payload = await request.validateUsing(createAuthorValidator)
    const author = await Author.create(payload)
    return response.created(author)
  }

  /**
   * Show individual record
   */
  async show({ params, response }: HttpContext) {
    const author = await Author.findOrFail(params.id)
    return response.ok(author)
  }

  /**
   * Handle form submission for the edit action
   */
  async update({ params, request, response }: HttpContext) {
    const author = await Author.findOrFail(params.id)
    const payload = await request.validateUsing(updateAuthorValidator)
    author.merge(payload)
    await author.save()
    return response.ok(author)
  }

  /**
   * Delete record
   */
  async destroy({ params, response }: HttpContext) {
    const author = await Author.findOrFail(params.id)
    const book = await author.related('books').query().first()
    if (book) {
      return response.conflict({
        errors: [
          {
            message:
              'Cannot delete this author because books are still linked to it. Delete or reassign these books first.',
          },
        ],
      })
    }
    await author.delete()
    return response.noContent()
  }
}
