import Book from '#models/book'
import { createBookValidator, updateBookValidator } from '#validators/book'
import type { HttpContext } from '@adonisjs/core/http'

export default class BooksController {
  /**
   * Display a list of resource
   */
  async index({ response }: HttpContext) {
    const books = await Book.query().preload('author').preload('genre').orderBy('title')
    return response.ok(books)
  }

  /**
   * Handle form submission for the create action
   */
  async store({ request, response, auth }: HttpContext) {
    const payload = await request.validateUsing(createBookValidator)
    const completePayload = { ...payload, user_id: auth.user!.id }
    const book = await Book.create(completePayload)
    return response.created(book)
  }

  /**
   * Show individual record
   */
  async show({ params, response }: HttpContext) {
    const book = await Book.query()
      .preload('author')
      .preload('genre')
      .where('id', params.id)
      .firstOrFail()
    return response.ok(book)
  }

  /**
   * Handle form submission for the edit action
   */
  async update({ params, request, response }: HttpContext) {
    const book = await Book.findOrFail(params.id)
    const payload = await request.validateUsing(updateBookValidator)
    book.merge(payload)
    await book.save()
    return response.ok(book)
  }

  /**
   * Delete record
   */
  async destroy({ params, response }: HttpContext) {
    const book = await Book.findOrFail(params.id)
    await book.delete()
    return response.noContent()
  }
}
