import Genre from '#models/genre'
import { BaseSeeder } from '@adonisjs/lucid/seeders'

export default class extends BaseSeeder {
  async run() {
    // Write your database queries inside the run method
    await Genre.updateOrCreateMany(
      ['name'],
      [
        { name: 'Education' },
        { name: 'Media' },
        { name: 'Roman' },
        { name: 'Science-Fiction' },
        { name: 'Policier' },
        { name: 'Poésie' },
        { name: 'Manga' },
      ]
    )
  }
}
