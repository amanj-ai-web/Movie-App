import { useState } from 'react'
import './App.css'
import './index.css'
import Header from './components/Header'
import SearchBar from './components/SearchBar'
import MovieCard from './components/MovieCard'
import MovieModal from './components/MovieModal'
import { searchMovies, getMovieDetails } from './services/movieService'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faExclamationTriangle, faFilm } from '@fortawesome/free-solid-svg-icons'

function App() {
  const [movies, setMovies] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [selectedMovie, setSelectedMovie] = useState(null)
  const [movieDetails, setMovieDetails] = useState(null)

  const handleSearch = async (query, type) => {
    setLoading(true)
    setError('')
    setMovies([])
    setSelectedMovie(null)

    const result = await searchMovies(query, type)

    if (result.Response === 'True') {
      setMovies(result.Search)
    } else {
      setError('No movies found. Try another search.')
    }
    setLoading(false)
  }

  const handleMovieClick = async (movie) => {
    setSelectedMovie(movie)
    const details = await getMovieDetails(movie.imdbID)
    setMovieDetails(details)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-slate-900 to-gray-950">
      <Header />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-8 py-8 md:py-12">
        <SearchBar onSearch={handleSearch} />

        {/* Error Message */}
        {error && (
          <div className="bg-red-900/30 border-l-4 border-red-500 text-red-200 p-6 mb-8 rounded-lg backdrop-blur-sm text-sm sm:text-base">
            <p className="font-semibold flex items-center">
              <FontAwesomeIcon icon={faExclamationTriangle} className="mr-2" />
              {error}
            </p>
          </div>
        )}

        {/* Loading State */}
        {loading && (
          <div className="flex justify-center items-center py-20">
            <div className="text-center">
              <div className="inline-block">
                <div className="w-12 h-12 sm:w-16 sm:h-16 border-4 border-red-600 border-t-red-300 rounded-full animate-spin"></div>
              </div>
              <p className="text-white mt-6 text-lg sm:text-xl font-semibold flex items-center justify-center">
                <FontAwesomeIcon icon={faFilm} className="mr-2 animate-bounce" />
                Searching movies...
              </p>
            </div>
          </div>
        )}

        {/* Movies Grid */}
        {!loading && movies.length > 0 && (
          <div>
            <div className="mb-8 flex items-center gap-3">
              <div className="w-2 h-8 bg-gradient-to-b from-red-600 to-red-800 rounded"></div>
              <p className="text-white text-xl sm:text-2xl font-bold">
                Found <span className="text-red-500">{movies.length}</span> {movies.length === 1 ? 'Result' : 'Results'}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8">
              {movies.map(movie => (
                <button
                  key={movie.imdbID}
                  onClick={() => handleMovieClick(movie)}
                  className="w-full transition-all duration-300 text-left bg-transparent border-0 p-0 cursor-pointer hover:opacity-90"
                  type="button"
                  aria-label={`View details for ${movie.Title}`}
                >
                  <MovieCard movie={movie} />
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Empty State */}
        {!loading && movies.length === 0 && !error && (
          <div className="text-center py-20">
            <FontAwesomeIcon icon={faFilm} className="text-white text-5xl sm:text-6xl font-bold mb-4" />
            <p className="text-white text-xl sm:text-2xl font-semibold mt-4">Search for your favorite movies</p>
            <p className="text-gray-400 text-sm sm:text-lg mt-2">Enter a movie title, actor name, or IMDb ID</p>
          </div>
        )}
      </div>

      {/* Movie Modal */}
      {selectedMovie && (
        <MovieModal
          movie={movieDetails || selectedMovie}
          onClose={() => {
            setSelectedMovie(null)
            setMovieDetails(null)
          }}
        />
      )}
    </div>
  )
}

export default App
