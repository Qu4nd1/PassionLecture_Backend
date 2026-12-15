import { UserFactory } from '#database/factories/user_factory'
import { BaseSeeder } from '@adonisjs/lucid/seeders'

export default class extends BaseSeeder {
  async run() {
    // Write your database queries inside the run method
    await UserFactory.merge({
      email: 'admin@example.ch',
      password: 'root',
      isAdmin: true,
    }).create()

    await UserFactory.merge({
      email: 'user@example.ch',
      password: 'lambda',
      isAdmin: false,
    }).create()

    await UserFactory.createMany(4)
  }
}
