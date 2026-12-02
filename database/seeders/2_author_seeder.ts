import Author from '#models/author'
import { BaseSeeder } from '@adonisjs/lucid/seeders'

export default class extends BaseSeeder {
  async run() {
    // Write your database queries inside the run method
    await Author.updateOrCreateMany(
      ['firstname', 'lastname'],
      [
        { firstname: 'Alex', lastname: 'Martinez' },
        { firstname: 'Jamie', lastname: 'Lopez' },
        { firstname: 'Raj', lastname: 'Patel' },
        { firstname: 'Morgan', lastname: 'Lee' },
        { firstname: 'Romain', lastname: 'Gary' },
        { firstname: 'Albert', lastname: 'Camus' },
        { firstname: 'Frank', lastname: 'Herbert' },
        { firstname: 'Ray', lastname: 'Bradbury' },
        { firstname: 'Agatha', lastname: 'Christie' },
        { firstname: 'Arthur', lastname: 'Conan Doyle' },
        { firstname: 'Charles', lastname: 'Baudelaire' },
        { firstname: 'Guillaume', lastname: 'Apollinaire' },
        { firstname: 'Eiichiro', lastname: 'Oda' },
        { firstname: 'Masashi', lastname: 'Kishimoto' },
      ]
    )
  }
}
