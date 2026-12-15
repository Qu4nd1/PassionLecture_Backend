import vine from '@vinejs/vine'

const name = () => vine.string().trim().minLength(2).maxLength(50)

export const createGenreValidator = vine.create({
  name: name().unique({
    table: 'genres',
    column: 'name',
  }),
})

export const updateGenreValidator = vine.create({
  name: name()
    .unique({
      table: 'genres',
      column: 'name',
      filter: (db, value, field) => {
        db.whereNot('id', field.meta.genreId)
      },
    })
    .optional(),
})
