
import { extraMovies } from './extraMovies.js'

const baseMovies = [
  {
    id: 1,
    title: 'Dune: Part Two',
    overview: 'Paul Atreides unites with Chani and the Fremen while seeking revenge against the conspirators who destroyed his family.',
    poster_path: '/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg',
    backdrop_path: '/xOMo8BRK7PfcJv9JCnx7s5hj0PX.jpg',
    vote_average: 8.2,
    release_date: '2024-02-27',
    genre_ids: [878, 12, 28],
    genres: ['Science Fiction', 'Adventure', 'Action'],
    runtime: 166,
    videoKey: 'Way9Dexny3w'
  },
  {
    id: 2,
    title: 'Interstellar',
    overview: 'A team of explorers travels beyond this galaxy to discover whether mankind has a future among the stars.',
    poster_path: '/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg',
    backdrop_path: '/rAiYTfKGqDCRIIqo664sY9XZIvQ.jpg',
    vote_average: 8.7,
    release_date: '2014-11-05',
    genre_ids: [12, 18, 878],
    genres: ['Adventure', 'Drama', 'Science Fiction'],
    runtime: 169,
    videoKey: 'zSWdZVtXT7E'
  },
  {
    id: 3,
    title: 'The Dark Knight',
    overview: 'Batman faces his greatest psychological and physical tests when the Joker wreaks havoc on Gotham.',
    poster_path: '/qJ2tW6WMUDux911r6m7haRef0WH.jpg',
    backdrop_path: '/hkBaDkMWbLaf8B1lsWsKX7Ew3Xq.jpg',
    vote_average: 9.0,
    release_date: '2008-07-16',
    genre_ids: [28, 80, 18],
    genres: ['Action', 'Crime', 'Drama'],
    runtime: 152,
    videoKey: 'EXeTwQWrcwY'
  },
  {
    id: 4,
    title: 'Spider-Man: Across the Spider-Verse',
    overview: 'Miles Morales catapults across the Multiverse, where he encounters a team of Spider-People.',
    poster_path: '/8Vt6mWEReuy4Of61Lnj5XjzuHOu.jpg',
    backdrop_path: '/4HodYYKEIsGOdinkGi2Ucz6X9i0.jpg',
    vote_average: 8.4,
    release_date: '2023-05-31',
    genre_ids: [16, 28, 12],
    genres: ['Animation', 'Action', 'Adventure'],
    runtime: 140,
    videoKey: 'shW9i6k8cB0'
  },
  {
    id: 5,
    title: 'Oppenheimer',
    overview: 'The story of J. Robert Oppenheimer and his role in the development of the atomic bomb.',
    poster_path: '/ptpr0kGAckfQkJeJIt8st5dglvd.jpg',
    backdrop_path: '/fm6KqXpk3M2HVveHwCrBSSBaO0V.jpg',
    vote_average: 8.1,
    release_date: '2023-07-19',
    genre_ids: [18, 36],
    genres: ['Drama', 'History'],
    runtime: 181,
    videoKey: 'uYPbbksJxIg'
  },
  {
    id: 6,
    title: 'Everything Everywhere All at Once',
    overview: 'An exhausted laundromat owner is swept into an adventure where she alone can save existence.',
    poster_path: '/w3LxiVYdWWRvEVdn5RYq6jIqkb1.jpg',
    backdrop_path: '/ss0Os3uWJfQAENILHZ12jzS7vlo.jpg',
    vote_average: 7.8,
    release_date: '2022-03-24',
    genre_ids: [28, 12, 878],
    genres: ['Action', 'Adventure', 'Science Fiction'],
    runtime: 140,
    videoKey: 'wxN1T1uxQ2g'
  },
  {
    id: 7,
    title: 'The Batman',
    overview: 'Batman ventures into Gotham City’s underworld when a sadistic killer leaves behind a trail of cryptic clues.',
    poster_path: '/74xTEgt7R36Fpooo50r9T25onhq.jpg',
    backdrop_path: '/b0PlSFdDwbyK0cf5RxwDpaOJQvQ.jpg',
    vote_average: 7.7,
    release_date: '2022-03-01',
    genre_ids: [80, 9648, 28],
    genres: ['Crime', 'Mystery', 'Action'],
    runtime: 177,
    videoKey: 'mqqft2x_Aa4'
  },
  {
    id: 8,
    title: 'Top Gun: Maverick',
    overview: 'After more than thirty years, Maverick is still pushing the envelope as a top naval aviator.',
    poster_path: '/62HCnUTziyWcpDaBO2i1DX17ljH.jpg',
    backdrop_path: '/AaV1YIdWKnjAIAOe8UUKBFm327v.jpg',
    vote_average: 8.2,
    release_date: '2022-05-24',
    genre_ids: [28, 18],
    genres: ['Action', 'Drama'],
    runtime: 131,
    videoKey: 'giXco2jaZ_4'
  },
  {
    id: 9,
    title: 'Parasite',
    overview: 'Greed and class discrimination threaten the newly formed symbiotic relationship between two families.',
    poster_path: '/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg',
    backdrop_path: '/TU9NIjwzjoKPwQHoHshkFcQUCG.jpg',
    vote_average: 8.5,
    release_date: '2019-05-30',
    genre_ids: [35, 18, 53],
    genres: ['Comedy', 'Drama', 'Thriller'],
    runtime: 132,
    videoKey: '5xH0HfJHsaY'
  },
  {
    id: 10,
    title: 'Whiplash',
    overview: 'A promising young drummer enrolls at a cut-throat music conservatory where his dreams are mentored by an instructor who will stop at nothing.',
    poster_path: '/7fn624j5lj3xTme2SgiLCe.jpg',
    backdrop_path: '/6bbZ6XyvgM3B7b8p3h4l5p.jpg',
    vote_average: 8.4,
    release_date: '2014-10-10',
    genre_ids: [18, 10402],
    genres: ['Drama', 'Music'],
    runtime: 107,
    videoKey: '7d_jQycdQGo'
  },
  {
    id: 11,
    title: 'The Grand Budapest Hotel',
    overview: 'A legendary concierge and his young protégé become embroiled in a story of theft and family secrets.',
    poster_path: '/eWdyYQreja6JGCzqHWXpWHDrrPo.jpg',
    backdrop_path: '/nX5XotM9yprCKarRH4fzOq1VM1J.jpg',
    vote_average: 8.0,
    release_date: '2014-02-26',
    genre_ids: [35, 18],
    genres: ['Comedy', 'Drama'],
    runtime: 99,
    videoKey: '1Fg5iWmQjwk'
  },
  {
    id: 12,
    title: 'Coco',
    overview: 'Aspiring musician Miguel enters the Land of the Dead to find his great-great-grandfather.',
    poster_path: '/gGEsBPAijhVUFoiNpgZXqRVWJt2.jpg',
    backdrop_path: '/askg3SMvhqEl4OL52YuvdtY40Yb.jpg',
    vote_average: 8.2,
    release_date: '2017-10-27',
    genre_ids: [16, 10751, 14],
    genres: ['Animation', 'Family', 'Fantasy'],
    runtime: 105,
    videoKey: 'Rvr68u6k5sI'
  }
]

export const demoMovies = [...baseMovies, ...extraMovies]

/*
 * Poster URL helper.
 *
 * Local poster:
 * poster_path: '/posters/whiplash.jpg'
 *
 * TMDB poster:
 * poster_path: '/7fn624j5lj3xTme2SgiLCe.jpg'
 */
export const imageUrl = (path, size = 'w500') => {
  if (!path) return ''

  // Use locally stored poster images directly.
  if (
    path.startsWith('/posters/') ||
    path.startsWith('/assets/')
  ) {
    return path
  }

  // Allow complete image URLs.
  if (/^https?:\/\//i.test(path)) {
    return path
  }

  // Use TMDB image server for TMDB poster paths.
  const cleanPath = path.startsWith('/') ? path : `/${path}`

  return `https://image.tmdb.org/t/p/${size}${cleanPath}`
}

// Cinematic fallback poster palettes.
const posterPalettes = [
  ['#1b2944', '#c18b35'],
  ['#3a1834', '#d6a34a'],
  ['#132f35', '#bd7c46'],
  ['#29203e', '#c99b56'],
  ['#3b2020', '#d7b56d'],
  ['#172b45', '#9e7440']
]

// Generate a fallback poster when an image is unavailable.
export const posterFallbackUrl = (movie = {}) => {
  const [a, b] =
    posterPalettes[
      Math.abs(Number(movie.id) || 0) % posterPalettes.length
    ]

  const title = String(movie.title || 'CinemaScope')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')

  const words = title.split(' ')
  const lines = []
  let line = ''

  words.forEach(word => {
    if ((line + ' ' + word).trim().length > 17) {
      if (line) lines.push(line)
      line = word
    } else {
      line = (line + ' ' + word).trim()
    }
  })

  if (line) lines.push(line)

  const titleLines = lines
    .slice(0, 4)
    .map((t, i) => `
      <text
        x="48"
        y="${570 + i * 48}"
        font-size="${t.length > 15 ? 27 : 34}"
        font-weight="800"
      >${t}</text>
    `)
    .join('')

  const svg = `
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 500 750"
    >
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop stop-color="${a}"/>
          <stop offset="1" stop-color="${b}"/>
        </linearGradient>

        <radialGradient id="r">
          <stop stop-color="#ffe7ad" stop-opacity=".55"/>
          <stop offset="1" stop-color="#ffe7ad" stop-opacity="0"/>
        </radialGradient>
      </defs>

      <rect width="500" height="750" fill="url(#g)"/>

      <circle
        cx="360"
        cy="250"
        r="220"
        fill="url(#r)"
      />

      <path
        d="M0 470 Q130 350 250 470 T500 430 V750 H0Z"
        fill="#080b12"
        opacity=".48"
      />

      <path
        d="M0 110 H500 M0 122 H500"
        stroke="#f5d99b"
        stroke-opacity=".35"
      />

      <text
        x="48"
        y="76"
        fill="#f8dfaa"
        font-size="18"
        letter-spacing="5"
        font-family="Arial"
      >CINEMASCOPE</text>

      <text
        x="48"
        y="520"
        fill="#fff2d4"
        font-size="12"
        letter-spacing="3"
        font-family="Arial"
      >FEATURED FILM</text>

      <g fill="#fff4df" font-family="Arial">
        ${titleLines}
      </g>

      <text
        x="48"
        y="710"
        fill="#f1d08b"
        font-size="13"
        letter-spacing="4"
        font-family="Arial"
      >${String(movie.release_date || '').slice(0, 4)} • ${movie.genres?.[0] || 'FILM'}</text>
    </svg>
  `

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`
}

export const genres = [
  'Action',
  'Adventure',
  'Animation',
  'Comedy',
  'Crime',
  'Documentary',
  'Drama',
  'Family',
  'Fantasy',
  'History',
  'Horror',
  'Music',
  'Mystery',
  'Romance',
  'Science Fiction',
  'Thriller'
]
