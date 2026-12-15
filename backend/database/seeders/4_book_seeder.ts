import Author from '#models/author'
import Book from '#models/book'
import Genre from '#models/genre'
import { BaseSeeder } from '@adonisjs/lucid/seeders'

export default class extends BaseSeeder {
  async run() {
    // Write your database queries inside the run method
    // 1. Fetch the authors and genres once, and build lookup maps
    const authors = await Author.all()
    const genres = await Genre.all()

    const authorIds = new Map(authors.map((a) => [`${a.firstname} ${a.lastname}`, a.id]))
    const genreIds = new Map(genres.map((g) => [g.name, g.id]))

    // 2. The raw data, with names instead of ids
    const books = [
      {
        title: 'The Passionate Lecture',
        numberOfPages: 328,
        summary:
          'A practical guide to designing and delivering engaging lectures that inspire students to learn actively.',
        editorName: 'Scholarly Press',
        releaseYear: 2024,
        author: 'Alex Martinez',
        genre: 'Education',
        userId: 1,
        coverImage: '/images/the_passionate_lecture.jpg',
        extract: '/extract/passionate-lecture.pdf',
      },
      {
        title: 'Designing Inclusive Learning',
        numberOfPages: 210,
        summary:
          'Guidelines and practices to make learning environments accessible and welcoming for all students.',
        editorName: 'Inclusive Press',
        releaseYear: 2021,
        author: 'Jamie Lopez',
        genre: 'Education',
        userId: 3,
        coverImage: '/images/designing_inclusive_learning.jpg',
        extract: '/extract/inclusive-learning.pdf',
      },
      {
        title: 'Lecture to Screen',
        numberOfPages: 198,
        summary: 'Adapting traditional lectures for effective online and recorded delivery.',
        editorName: 'Digital Campus',
        releaseYear: 2020,
        author: 'Raj Patel',
        genre: 'Media',
        userId: 4,
        coverImage: '/images/lecture_to_screen.jpg',
        extract: '/extract/lecture-to-screen.pdf',
      },
      {
        title: 'Classroom Assessment Techniques',
        numberOfPages: 176,
        summary:
          'Quick, formative assessment methods instructors can use to gauge student learning.',
        editorName: 'Assessment Works',
        releaseYear: 2019,
        author: 'Morgan Lee',
        genre: 'Education',
        userId: 5,
        coverImage: '/images/classroom_assessment_techniques.jpg',
        extract: '/extract/assessment-techniques.pdf',
      },
      {
        title: "La Promesse de l'Aube",
        numberOfPages: 400,
        summary:
          "Romain Gary raconte son enfance et l'amour absolu de sa mère, qui place en lui toutes ses ambitions.",
        editorName: 'Gallimard',
        releaseYear: 1960,
        author: 'Romain Gary',
        genre: 'Roman',
        userId: 1,
        coverImage:
          'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=560&fit=crop&auto=format',
        extract: '/extract/la-promesse-de-l-aube.pdf',
      },
      {
        title: "L'Étranger",
        numberOfPages: 186,
        summary:
          "Meursault, indifférent au monde qui l'entoure, commet un meurtre sur une plage d'Alger et fait face à son procès.",
        editorName: 'Gallimard',
        releaseYear: 1942,
        author: 'Albert Camus',
        genre: 'Roman',
        userId: 2,
        coverImage: '/images/covers/l-etranger.jpg',
        extract: '/extract/l-etranger.pdf',
      },
      {
        title: 'Dune',
        numberOfPages: 412,
        summary:
          "Sur la planète désertique Arrakis, le jeune Paul Atréides se retrouve au cœur d'une lutte pour le contrôle de l'épice.",
        editorName: 'Chilton Books',
        releaseYear: 1965,
        author: 'Frank Herbert',
        genre: 'Science-Fiction',
        userId: 3,
        coverImage: '/images/covers/dune.jpg',
        extract: '/extract/dune.pdf',
      },
      {
        title: 'Fahrenheit 451',
        numberOfPages: 158,
        summary:
          'Dans une société où les livres sont interdits, le pompier Montag, chargé de les brûler, commence à remettre son métier en question.',
        editorName: 'Ballantine Books',
        releaseYear: 1953,
        author: 'Ray Bradbury',
        genre: 'Science-Fiction',
        userId: 4,
        coverImage: '/images/covers/fahrenheit-451.jpg',
        extract: '/extract/fahrenheit-451.pdf',
      },
      {
        title: 'Le Meurtre de Roger Ackroyd',
        numberOfPages: 288,
        summary:
          "Dans le village de King's Abbot, Hercule Poirot enquête sur la mort d'un riche notable et démêle les secrets de son entourage.",
        editorName: 'Collins Crime Club',
        releaseYear: 1926,
        author: 'Agatha Christie',
        genre: 'Policier',
        userId: 5,
        coverImage: '/images/covers/le-meurtre-de-roger-ackroyd.jpg',
        extract: '/extract/le-meurtre-de-roger-ackroyd.pdf',
      },
      {
        title: 'Le Chien des Baskerville',
        numberOfPages: 256,
        summary:
          'Sherlock Holmes et le docteur Watson enquêtent sur une légende de chien spectral qui hante la famille Baskerville.',
        editorName: 'George Newnes',
        releaseYear: 1902,
        author: 'Arthur Conan Doyle',
        genre: 'Policier',
        userId: 1,
        coverImage: '/images/covers/le-chien-des-baskerville.jpg',
        extract: '/extract/le-chien-des-baskerville.pdf',
      },
      {
        title: 'Les Fleurs du Mal',
        numberOfPages: 252,
        summary:
          "Recueil majeur de Baudelaire qui explore la beauté, le spleen, l'amour et la mort dans le Paris du XIXe siècle.",
        editorName: 'Poulet-Malassis',
        releaseYear: 1857,
        author: 'Charles Baudelaire',
        genre: 'Poésie',
        userId: 2,
        coverImage: '/images/covers/les-fleurs-du-mal.jpg',
        extract: '/extract/les-fleurs-du-mal.pdf',
      },
      {
        title: 'Alcools',
        numberOfPages: 160,
        summary:
          "Recueil d'Apollinaire qui mêle tradition et modernité, sans ponctuation, autour de l'amour, du souvenir et du temps qui passe.",
        editorName: 'Mercure de France',
        releaseYear: 1913,
        author: 'Guillaume Apollinaire',
        genre: 'Poésie',
        userId: 3,
        coverImage: '/images/covers/alcools.jpg',
        extract: '/extract/alcools.pdf',
      },
      {
        title: 'One Piece, Tome 1',
        numberOfPages: 208,
        summary:
          'Luffy, un jeune garçon au corps élastique, part en mer pour devenir le roi des pirates et trouver le trésor One Piece.',
        editorName: 'Shueisha',
        releaseYear: 1997,
        author: 'Eiichiro Oda',
        genre: 'Manga',
        userId: 4,
        coverImage: '/images/covers/one-piece-tome-1.jpg',
        extract: '/extract/one-piece-tome-1.pdf',
      },
      {
        title: 'Naruto, Tome 1',
        numberOfPages: 192,
        summary:
          'Naruto, un jeune ninja rejeté par son village, rêve de devenir Hokage pour être enfin reconnu de tous.',
        editorName: 'Shueisha',
        releaseYear: 1999,
        author: 'Masashi Kishimoto',
        genre: 'Manga',
        userId: 5,
        coverImage: '/images/covers/naruto-tome-1.jpg',
        extract: '/extract/naruto-tome-1.pdf',
      },
    ]

    // 3. Replace the names by ids, and fail loudly if one is missing
    const rows = books.map(({ author, genre, ...book }) => {
      const authorId = authorIds.get(author)
      const genreId = genreIds.get(genre)
      if (!authorId) throw new Error(`Author not found: ${author}`)
      if (!genreId) throw new Error(`Genre not found: ${genre}`)
      return { ...book, authorId, genreId }
    })

    // 4. Safe to run twice: a book is "the same" if it has the same title
    await Book.updateOrCreateMany('title', rows)
  }
}
