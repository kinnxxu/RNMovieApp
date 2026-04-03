import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';
import repository from '../api/movieRepository';

const MoviesContext = createContext(null);

export function MoviesProvider({ children }) {
  const [movies, setMovies] = useState([]);
  const [moviesLoading, setMoviesLoading] = useState(false);
  const [moviesError, setMoviesError] = useState('');
  const [trailersByMovie, setTrailersByMovie] = useState({});
  const [trailersLoadingByMovie, setTrailersLoadingByMovie] = useState({});
  const [trailersErrorByMovie, setTrailersErrorByMovie] = useState({});

  const loadMovies = useCallback(async () => {
    try {
      setMoviesLoading(true);
      setMoviesError('');
      const response = await repository.getPopularMovies();
      setMovies(Array.isArray(response?.results) ? response.results : []);
    } catch (error) {
      setMoviesError(error.message || 'Unable to load movies');
    } finally {
      setMoviesLoading(false);
    }
  }, []);

  const loadTrailers = useCallback(async movieId => {
    try {
      setTrailersLoadingByMovie(prev => ({ ...prev, [movieId]: true }));
      setTrailersErrorByMovie(prev => ({ ...prev, [movieId]: '' }));
      const response = await repository.getMovieTrailers(movieId);
      setTrailersByMovie(prev => ({
        ...prev,
        [movieId]: Array.isArray(response?.results) ? response.results : [],
      }));
    } catch (error) {
      setTrailersErrorByMovie(prev => ({
        ...prev,
        [movieId]: error.message || 'Unable to load trailers',
      }));
    } finally {
      setTrailersLoadingByMovie(prev => ({ ...prev, [movieId]: false }));
    }
  }, []);

  const value = useMemo(
    () => ({
      movies,
      moviesLoading,
      moviesError,
      loadMovies,
      trailersByMovie,
      trailersLoadingByMovie,
      trailersErrorByMovie,
      loadTrailers,
    }),
    [
      movies,
      moviesLoading,
      moviesError,
      loadMovies,
      trailersByMovie,
      trailersLoadingByMovie,
      trailersErrorByMovie,
      loadTrailers,
    ],
  );

  return <MoviesContext.Provider value={value}>{children}</MoviesContext.Provider>;
}

export function useMovies() {
  const context = useContext(MoviesContext);

  if (!context) {
    throw new Error('useMovies must be used inside MoviesProvider');
  }

  return context;
}
