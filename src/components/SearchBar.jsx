import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMagnifyingGlass, faFilter, faMagnifyingGlassLocation } from '@fortawesome/free-solid-svg-icons';

const SearchBar = ({ onSearch }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState('all');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      onSearch(searchTerm, filter);
      setSearchTerm('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl shadow-2xl p-8 mb-12 border border-red-900/30">
      <div className="flex w-full gap-5 items-end">
        <div className='flex flex-col w-[40%]'>
          <label className="block text-white font-bold mb-3 text-lg">
            <FontAwesomeIcon icon={faMagnifyingGlass} className="mr-2" />
            Search Movies
          </label>
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Enter movie name, actor, or IMDb ID..."
            className="w-full px-6 py-3 border-2 border-gray-600 bg-gray-700 text-white rounded-lg focus:outline-none focus:border-red-600 focus:ring-2 focus:ring-red-600/50 placeholder-gray-400 transition"
          />
        </div>

        <div className='flex flex-col w-[40%]'>
          <label className="block text-white font-bold mb-3 text-lg">
            <FontAwesomeIcon icon={faFilter} className="mr-2" />
            Filter by Type
          </label>
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="w-full px-6 py-3 border-2 border-gray-600 bg-gray-700 text-white rounded-lg focus:outline-none focus:border-red-600 focus:ring-2 focus:ring-red-600/50 transition"
          >
            <option value="all">All Types</option>
            <option value="movie">Movies Only</option>
            <option value="series">TV Series</option>
            <option value="episode">Episodes</option>
          </select>
        </div>

        <button
          type="submit"
          className="w-[20%] flex h-[52px] justify-center items-center bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white rounded-lg font-bold text-lg hover:shadow-2xl transform hover:scale-105 transition duration-300 shadow-lg"
        >
          <FontAwesomeIcon icon={faMagnifyingGlassLocation} className="mr-2" />
          Search Now
        </button>
      </div>
    </form>
  );
};

export default SearchBar;
