import { TMDB_API_KEY, TMDB_BASE_URL } from '../config/api';

async function request(endpoint) {
  if (!TMDB_API_KEY || TMDB_API_KEY === 'PASTE_YOUR_TMDB_API_KEY_HERE') {
    throw new Error('Please add your TMDB API key in src/config/api.js');
  }

  const separator = endpoint.includes('?') ? '&' : '?';
  const url = `${TMDB_BASE_URL}${endpoint}${separator}api_key=${TMDB_API_KEY}`;

  const response = await fetch(url);
  const json = await response.json();

  if (!response.ok) {
    throw new Error(json?.status_message || 'Request failed');
  }

  return json;
}

export async function fetchPopularMovies() {
  return request('/movie/popular');
}

export async function fetchMovieTrailers(movieId) {
  return request(`/movie/${movieId}/videos`);
}
