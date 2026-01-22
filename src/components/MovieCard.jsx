import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCalendar, faStar } from "@fortawesome/free-solid-svg-icons";

const MovieCard = ({ movie, onClick }) => {
  const posterUrl =
    movie.Poster === "N/A"
      ? "https://via.placeholder.com/300x450?text=No+Image"
      : movie.Poster;

  return (
    <button
      onClick={onClick}
      className="w-full group bg-gray-800 rounded-xl overflow-hidden shadow-xl hover:shadow-2xl hover:shadow-red-600/20 transition transform hover:-translate-y-2 cursor-pointer border border-gray-700 hover:border-red-600/50 text-left"
    >
      <div className="relative overflow-hidden h-80 bg-gray-900">
        <img
          src={posterUrl}
          alt={movie.Title}
          className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition duration-300 flex items-end">
          <div className="p-4 w-full">
            <p className="text-white text-sm font-semibold">
              Click for details
            </p>
          </div>
        </div>
        <div className="absolute top-3 right-3 bg-red-600 text-white px-4 py-1 rounded-full text-xs font-bold shadow-lg">
          {String(movie.Type).toUpperCase()}
        </div>
      </div>
      <div className="p-5 bg-gray-800/50">
        <h3 className="text-lg font-bold text-white truncate group-hover:text-red-400 transition">
          {String(movie.Title)}
        </h3>
        <p className="text-gray-300 text-sm mt-2 font-semibold">
          <FontAwesomeIcon icon={faCalendar} className="mr-2" />
          {String(movie.Year)}
        </p>
        <p className="text-gray-500 text-xs mt-3 opacity-75">
          IMDb: {String(movie.imdbID)}
        </p>
        <div className="mt-3 pt-3 border-t border-gray-700/30">
          <p className="text-xs text-gray-400">
            <FontAwesomeIcon icon={faStar} className="mr-2 text-yellow-400" />
            Click to view full details
          </p>
        </div>
      </div>
    </button>
  );
};

MovieCard.propTypes = {};

export default MovieCard;
