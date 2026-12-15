import { editRating } from '#abilities/main'
import Book from '#models/book'
import Rating from '#models/rating'
import { createRatingValidator, updateRatingValidator } from '#validators/rating'
import type { HttpContext } from '@adonisjs/core/http'

export default class RatingsController {
  /**
   * Display a list of resource
   */
  async index({ params, response }: HttpContext) {
    const book = await Book.findOrFail(params.book_id)
    const ratings = await book
      .related('ratings')
      .query()
      .preload('user')
      .orderBy('createdAt', 'desc')
    return response.ok(ratings)
  }

  /**
   * Handle form submission for the create action
   */
  async store({ auth, response, params, request }: HttpContext) {
    const book = await Book.findOrFail(params.book_id)
    const payload = await request.validateUsing(createRatingValidator)
    const completePayload = { ...payload, rating: payload.rating.toString(), userId: auth.user!.id }
    const checkRating = await book
      .related('ratings')
      .query()
      .where('user_id', auth.user!.id)
      .first()
    if (checkRating) {
      return response.conflict({
        errors: [
          {
            message:
              'Cannot rate this book because user has already rated it once. Update or delete the other rating first.',
          },
        ],
      })
    }
    const rating = await book.related('ratings').create(completePayload)
    return response.created(rating)
  }

  /**
   * Show individual record
   */
  async show({ params, response }: HttpContext) {
    const rating = await Rating.findOrFail(params.id)
    return response.ok(rating)
  }

  /**
   * Handle form submission for the edit action
   */
  async update({ params, bouncer, response, request }: HttpContext) {
    const ratingRecord = await Rating.findOrFail(params.id)
    await bouncer.authorize(editRating, ratingRecord)
    const payload = await request.validateUsing(updateRatingValidator)
    const { rating, ...other } = payload
    ratingRecord.merge(other)
    if (rating !== undefined) {
      ratingRecord.rating = rating.toString()
    }
    await ratingRecord.save()
    return response.ok(ratingRecord)
  }

  /**
   * Delete record
   */
  async destroy({ params, bouncer, response }: HttpContext) {
    const rating = await Rating.findOrFail(params.id)
    await bouncer.authorize(editRating, rating)
    await rating.delete()
    return response.noContent()
  }
}
