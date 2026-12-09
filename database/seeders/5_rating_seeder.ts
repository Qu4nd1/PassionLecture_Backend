import Book from '#models/book'
import Rating from '#models/rating'
import { BaseSeeder } from '@adonisjs/lucid/seeders'

export default class extends BaseSeeder {
  async run() {
    // Write your database queries inside the run method
    const books = await Book.all()
    const bookIds = new Map<string, number>(books.map((b) => [b.title, b.id]))

    const ratings = [
      {
        userId: 1,
        bookTitle: 'The Passionate Lecture',
        rating: 5,
        comment: 'Insightful and practical — transformed my lectures.',
      },
      {
        userId: 2,
        bookTitle: 'The Passionate Lecture',
        rating: 5,
        comment: 'Clear structure and lots of concrete tips to keep students engaged.',
      },
      {
        userId: 3,
        bookTitle: 'The Passionate Lecture',
        rating: 4.5,
        comment: 'Good read, though a few chapters repeat the same ideas.',
      },
      {
        userId: 5,
        bookTitle: 'The Passionate Lecture',
        rating: 3,
        comment: 'Useful for new teachers, a bit basic for experienced ones.',
      },
      {
        userId: 3,
        bookTitle: 'Designing Inclusive Learning',
        rating: 5,
        comment: 'Helpful accessibility tips and checklists.',
      },
      {
        userId: 1,
        bookTitle: 'Designing Inclusive Learning',
        rating: 5,
        comment: 'Finally a book that treats accessibility as a core design principle.',
      },
      {
        userId: 4,
        bookTitle: 'Designing Inclusive Learning',
        rating: 5,
        comment: 'Practical checklists, I used them to review my whole course.',
      },
      {
        userId: 6,
        bookTitle: 'Designing Inclusive Learning',
        rating: 4,
        comment: 'Solid content but I would have liked more real-life case studies.',
      },
      {
        userId: 4,
        bookTitle: 'Lecture to Screen',
        rating: 4,
        comment: 'Good guidance for recording and streaming lectures.',
      },
      {
        userId: 1,
        bookTitle: 'Lecture to Screen',
        rating: 4,
        comment: 'Great advice on lighting, audio and pacing for recorded lectures.',
      },
      {
        userId: 2,
        bookTitle: 'Lecture to Screen',
        rating: 3,
        comment: 'Somewhat dated on the technology side, but the principles hold up.',
      },
      {
        userId: 5,
        bookTitle: 'Lecture to Screen',
        rating: 5,
        comment: 'Helped me move my courses online without losing student attention.',
      },
      {
        userId: 5,
        bookTitle: 'Classroom Assessment Techniques',
        rating: 4,
        comment: 'Quick techniques I started using right away.',
      },
      {
        userId: 2,
        bookTitle: 'Classroom Assessment Techniques',
        rating: 5,
        comment: 'Short, efficient techniques that take only a few minutes per class.',
      },
      {
        userId: 3,
        bookTitle: 'Classroom Assessment Techniques',
        rating: 4,
        comment: 'Handy reference book, I keep it on my desk.',
      },
      {
        userId: 6,
        bookTitle: 'Classroom Assessment Techniques',
        rating: 3,
        comment: 'Good ideas but the layout could be more readable.',
      },
      {
        userId: 1,
        bookTitle: "L'Étranger",
        rating: 5,
        comment: 'Un classique glaçant, la première phrase est inoubliable.',
      },
      {
        userId: 3,
        bookTitle: "L'Étranger",
        rating: 4,
        comment: "Style sobre et efficace, mais le personnage m'a laissé distant.",
      },
      {
        userId: 4,
        bookTitle: "L'Étranger",
        rating: 5,
        comment: "Une réflexion profonde sur l'absurde, à relire plusieurs fois.",
      },
      {
        userId: 6,
        bookTitle: "L'Étranger",
        rating: 4,
        comment: "Lecture imposée au lycée que j'ai fini par apprécier des années plus tard.",
      },
      {
        userId: 1,
        bookTitle: 'Dune',
        rating: 5,
        comment:
          "Un univers d'une richesse incroyable, politique et écologie s'y mêlent à merveille.",
      },
      {
        userId: 2,
        bookTitle: 'Dune',
        rating: 4,
        comment: 'Démarrage lent mais la seconde moitié est captivante.',
      },
      {
        userId: 4,
        bookTitle: 'Dune',
        rating: 5,
        comment: "Le meilleur livre de science-fiction que j'aie lu, tout simplement.",
      },
      {
        userId: 5,
        bookTitle: 'Dune',
        rating: 4,
        comment: 'Beaucoup de personnages et de termes à retenir, mais ça en vaut la peine.',
      },
      {
        userId: 6,
        bookTitle: 'Dune',
        rating: 5,
        comment: "Une saga épique, j'ai enchaîné directement avec le tome suivant.",
      },
      {
        userId: 2,
        bookTitle: 'Fahrenheit 451',
        rating: 5,
        comment: "Une dystopie courte et percutante, toujours d'actualité.",
      },
      {
        userId: 3,
        bookTitle: 'Fahrenheit 451',
        rating: 4,
        comment: "Idée géniale, j'aurais aimé que la fin soit plus développée.",
      },
      {
        userId: 5,
        bookTitle: 'Fahrenheit 451',
        rating: 5,
        comment: 'Un vrai hommage à la lecture, ça donne envie de relire tous ses classiques.',
      },
      {
        userId: 6,
        bookTitle: 'Fahrenheit 451',
        rating: 4,
        comment: "Lecture rapide et marquante, l'écriture de Bradbury est très imagée.",
      },
      {
        userId: 1,
        bookTitle: 'Le Meurtre de Roger Ackroyd',
        rating: 5,
        comment: "Un twist final que je n'ai absolument pas vu venir !",
      },
      {
        userId: 3,
        bookTitle: 'Le Meurtre de Roger Ackroyd',
        rating: 5,
        comment: 'Poirot au sommet de son art, une intrigue parfaitement construite.',
      },
      {
        userId: 4,
        bookTitle: 'Le Meurtre de Roger Ackroyd',
        rating: 4,
        comment: 'Un peu bavard au début, mais la résolution est brillante.',
      },
      {
        userId: 6,
        bookTitle: 'Le Meurtre de Roger Ackroyd',
        rating: 5,
        comment: 'Un grand classique du roman policier, à lire absolument.',
      },
      {
        userId: 2,
        bookTitle: 'Le Chien des Baskerville',
        rating: 5,
        comment: 'Ambiance de lande brumeuse parfaitement réussie, on a presque peur.',
      },
      {
        userId: 4,
        bookTitle: 'Le Chien des Baskerville',
        rating: 4,
        comment: 'Holmes et Watson forment un duo irrésistible.',
      },
      {
        userId: 5,
        bookTitle: 'Le Chien des Baskerville',
        rating: 5,
        comment: "Une enquête haletante, l'atmosphère gothique est un vrai plaisir.",
      },
      {
        userId: 6,
        bookTitle: 'Le Chien des Baskerville',
        rating: 3,
        comment:
          "Agréable à lire mais l'énigme est moins surprenante que dans d'autres romans policiers.",
      },
      {
        userId: 1,
        bookTitle: 'Les Fleurs du Mal',
        rating: 5,
        comment: "Des vers d'une beauté sombre, le spleen de Baudelaire est unique.",
      },
      {
        userId: 3,
        bookTitle: 'Les Fleurs du Mal',
        rating: 4,
        comment: "Certains poèmes sont sublimes, d'autres plus difficiles d'accès.",
      },
      {
        userId: 5,
        bookTitle: 'Les Fleurs du Mal',
        rating: 5,
        comment: 'Un recueil intemporel que je redécouvre à chaque lecture.',
      },
      {
        userId: 6,
        bookTitle: 'Les Fleurs du Mal',
        rating: 4,
        comment: 'Magnifique mais exigeant, mieux vaut le lire avec des notes.',
      },
      {
        userId: 1,
        bookTitle: 'Alcools',
        rating: 4,
        comment: "L'absence de ponctuation donne un rythme fascinant aux poèmes.",
      },
      {
        userId: 2,
        bookTitle: 'Alcools',
        rating: 5,
        comment: "Le Pont Mirabeau m'a donné envie de lire tout le recueil.",
      },
      {
        userId: 4,
        bookTitle: 'Alcools',
        rating: 3,
        comment: 'Un peu hermétique par moments, mais très musical.',
      },
      {
        userId: 6,
        bookTitle: 'Alcools',
        rating: 4,
        comment: 'Apollinaire mélange tradition et modernité avec beaucoup de talent.',
      },
      {
        userId: 1,
        bookTitle: 'One Piece, Tome 1',
        rating: 5,
        comment: "Un premier tome plein d'énergie, on s'attache tout de suite à Luffy.",
      },
      {
        userId: 2,
        bookTitle: 'One Piece, Tome 1',
        rating: 5,
        comment: "Humour, aventure et amitié : le début parfait d'une grande série.",
      },
      {
        userId: 3,
        bookTitle: 'One Piece, Tome 1',
        rating: 4,
        comment: 'Le dessin est encore un peu brut mais le potentiel est évident.',
      },
      {
        userId: 5,
        bookTitle: 'One Piece, Tome 1',
        rating: 5,
        comment: "Lecture rapide et addictive, j'ai tout de suite acheté la suite.",
      },
      {
        userId: 6,
        bookTitle: 'One Piece, Tome 1',
        rating: 4,
        comment: "Un bon début, même si je préfère la suite de l'aventure.",
      },
      {
        userId: 1,
        bookTitle: 'Naruto, Tome 1',
        rating: 5,
        comment: 'Naruto est un personnage attachant dès les premières pages.',
      },
      {
        userId: 3,
        bookTitle: 'Naruto, Tome 1',
        rating: 4,
        comment: 'Une bonne introduction au monde des ninjas, les combats sont dynamiques.',
      },
      {
        userId: 4,
        bookTitle: 'Naruto, Tome 1',
        rating: 3,
        comment: "Un peu classique comme début, mais l'émotion est bien présente.",
      },
      {
        userId: 6,
        bookTitle: 'Naruto, Tome 1',
        rating: 4,
        comment: 'Un shonen culte, ce premier tome pose très bien les bases.',
      },
    ]
    const rows = ratings.map(({ bookTitle, ...rating }) => {
      const bookId = bookIds.get(bookTitle)
      if (!bookId) throw new Error(`Book not found: ${bookTitle}`)
      return { ...rating, bookId }
    })

    await Rating.updateOrCreateMany(['userId', 'bookId'], rows)
  }
}
