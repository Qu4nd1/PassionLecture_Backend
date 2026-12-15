import vine from '@vinejs/vine'

const firstName = () => vine.string().trim().minLength(1).maxLength(50)
const lastName = () => vine.string().trim().minLength(1).maxLength(50)

export const createAuthorValidator = vine.create({
  firstname: firstName(),
  lastname: lastName(),
})

export const updateAuthorValidator = vine.create({
  firstname: firstName().optional(),
  lastname: lastName().optional(),
})
