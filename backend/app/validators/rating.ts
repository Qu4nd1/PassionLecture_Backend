import vine from '@vinejs/vine'

const rating = () => vine.number().min(1).max(5)
const comment = () => vine.string().maxLength(10000)

export const createRatingValidator = vine.create({
  rating: rating(),
  comment: comment(),
})

export const updateRatingValidator = vine.create({
  rating: rating().optional(),
  comment: comment().optional(),
})
