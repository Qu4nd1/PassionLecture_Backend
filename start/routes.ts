/*
|--------------------------------------------------------------------------
| Routes file
|--------------------------------------------------------------------------
|
| The routes file is used for defining the HTTP routes.
|
*/

import { middleware } from '#start/kernel'
import router from '@adonisjs/core/services/router'
import { controllers } from '#generated/controllers'

router.get('/', () => {
  return { hello: 'world' }
})

router
  .group(() => {
    router
      .group(() => {
        router.post('signup', [controllers.NewAccount, 'store'])
        router.post('login', [controllers.AccessTokens, 'store'])
      })
      .prefix('auth')
      .as('auth')

    router
      .group(() => {
        router.get('profile', [controllers.Profile, 'show'])
        router.post('logout', [controllers.AccessTokens, 'destroy'])
      })
      .prefix('account')
      .as('profile')
      .use(middleware.auth())

    // Routes pour le CRUD /books
    router
      .resource('books', controllers.Books)
      .use(['store', 'update', 'destroy'], middleware.auth())
      .apiOnly()
    // Routes pour le CRUD /authors
    router
      .resource('authors', controllers.Authors)
      .use(['store', 'update', 'destroy'], middleware.auth())
      .apiOnly()
    // Routes pour le CRUD /genres
    router
      .resource('genres', controllers.Genres)
      .use(['store', 'update', 'destroy'], middleware.auth())
      .apiOnly()
    // Routes pour le CRUD /ratings
    router
      .resource('ratings', controllers.Ratings)
      .use(['store', 'update', 'destroy'], middleware.auth())
      .apiOnly()
  })
  .prefix('/api/v1')

// Route de test
router.get('test', async () => {
  return 'API is working!'
})
