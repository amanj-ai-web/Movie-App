import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faX, faStar } from '@fortawesome/free-solid-svg-icons';

const MovieModal = ({ movie, onClose }) => {
  if (!movie) return null;

  const posterUrl = movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/300x450?text=No+Image';

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-2xl w-full max-h-96 overflow-y-auto shadow-2xl slide-in-up">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 text-2xl z-10"
        >
          <FontAwesomeIcon icon={faX} />
        </button>

        <div className="grid md:grid-cols-3 gap-6 p-6">
          {/* Poster */}
          <div className="md:col-span-1">
            <img
              src={posterUrl}
              alt={movie.Title}
              className="w-full rounded-lg shadow-lg"
            />
          </div>

          {/* Details */}
          <div className="md:col-span-2 space-y-3">
            <div>
              <h2 className="text-3xl font-bold text-gray-800 mb-2">{movie.Title}</h2>
              <p className="text-gray-600">{movie.Year}</p>
            </div>

            {movie.Rated && movie.Rated !== 'N/A' && (
              <div>
                <p className="text-gray-700"><strong>Rating:</strong> {movie.Rated}</p>
              </div>
            )}

            {movie.Runtime && movie.Runtime !== 'N/A' && (
              <div>
                <p className="text-gray-700"><strong>Duration:</strong> {movie.Runtime}</p>
              </div>
            )}

            {movie.Director && movie.Director !== 'N/A' && (
              <div>
                <p className="text-gray-700"><strong>Director:</strong> {movie.Director}</p>
              </div>
            )}

            {movie.Writer && movie.Writer !== 'N/A' && (
              <div>
                <p className="text-gray-700"><strong>Writer:</strong> {movie.Writer}</p>
              </div>
            )}

            {movie.Genre && movie.Genre !== 'N/A' && (
              <div>
                <p className="text-gray-700"><strong>Genre:</strong> {movie.Genre}</p>
              </div>
            )}

            {movie.Plot && movie.Plot !== 'N/A' && (
              <div>
                <p className="text-gray-700"><strong>Plot:</strong></p>
                <p className="text-gray-600 text-sm">{movie.Plot}</p>
              </div>
            )}

            {movie.imdbRating && movie.imdbRating !== 'N/A' && (
              <div className="bg-yellow-50 p-3 rounded-lg">
                <p className="text-lg font-semibold text-yellow-700">
                  <FontAwesomeIcon icon={faStar} className="mr-2 text-yellow-400" />
                  IMDb Rating: {movie.imdbRating}/10
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieModal;
