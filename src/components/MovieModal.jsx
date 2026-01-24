import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faX, faStar } from '@fortawesome/free-solid-svg-icons';

const MovieModal = ({ movie, onClose }) => {
  if (!movie) return null;

  const posterUrl =
    movie.Poster !== 'N/A'
      ? movie.Poster
      : 'https://via.placeholder.com/300x450?text=No+Image';

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="relative bg-white rounded-lg w-full max-w-2xl sm:max-w-3xl max-h-[90vh] overflow-y-auto shadow-2xl animate-slide-in-up">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 text-2xl z-10"
        >
          <FontAwesomeIcon icon={faX} />
        </button>

        {/* Modal Content */}
        <div className="flex flex-col md:flex-row gap-4 md:gap-6 p-4 sm:p-6">
          {/* Poster */}
          <div className="md:w-1/3 flex-shrink-0">
            <img
              src={posterUrl}
              alt={movie.Title}
              className="w-full rounded-lg shadow-lg"
            />
          </div>

          {/* Details */}
          <div className="md:w-2/3 space-y-2 sm:space-y-3">
            {/* Title & Year */}
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-1 sm:mb-2 truncate">
                {movie.Title}
              </h2>
              <p className="text-gray-600 text-sm sm:text-base">{movie.Year}</p>
            </div>

            {/* Optional Info */}
            {movie.Rated && movie.Rated !== 'N/A' && (
              <p className="text-gray-700 text-sm sm:text-base">
                <strong>Rating:</strong> {movie.Rated}
              </p>
            )}

            {movie.Runtime && movie.Runtime !== 'N/A' && (
              <p className="text-gray-700 text-sm sm:text-base">
                <strong>Duration:</strong> {movie.Runtime}
              </p>
            )}

            {movie.Director && movie.Director !== 'N/A' && (
              <p className="text-gray-700 text-sm sm:text-base">
                <strong>Director:</strong> {movie.Director}
              </p>
            )}

            {movie.Writer && movie.Writer !== 'N/A' && (
              <p className="text-gray-700 text-sm sm:text-base">
                <strong>Writer:</strong> {movie.Writer}
              </p>
            )}

            {movie.Genre && movie.Genre !== 'N/A' && (
              <p className="text-gray-700 text-sm sm:text-base">
                <strong>Genre:</strong> {movie.Genre}
              </p>
            )}

            {movie.Plot && movie.Plot !== 'N/A' && (
              <div>
                <p className="text-gray-700 text-sm sm:text-base font-semibold">Plot:</p>
                <p className="text-gray-600 text-xs sm:text-sm">{movie.Plot}</p>
              </div>
            )}

            {movie.imdbRating && movie.imdbRating !== 'N/A' && (
              <div className="bg-yellow-50 p-2 sm:p-3 rounded-lg mt-2 sm:mt-3">
                <p className="text-sm sm:text-lg font-semibold text-yellow-700 flex items-center">
                  <FontAwesomeIcon icon={faStar} className="mr-2 text-yellow-400 text-sm sm:text-base" />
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
