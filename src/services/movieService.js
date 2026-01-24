import axios from 'axios';

const API_KEY = 'a277d9db';
const API_URL = 'https://www.omdbapi.com/';

export const searchMovies = async (query, type) => {
  try {
    const response = await axios.get(API_URL, {
      params: {
        apikey: API_KEY,
        s: query,
        type: type === 'all' ? '' : type 
      }
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching movies:', error);
    return { Response: 'False' };
  }
};

export const getMovieDetails = async (imdbID) => {
  try {
    const response = await axios.get(API_URL, {
      params: {
        apikey: API_KEY,
        i: imdbID
      }
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching movie details:', error);
    return null;
  }
};
