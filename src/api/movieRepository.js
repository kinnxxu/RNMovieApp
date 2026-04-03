import { fetchMovieTrailers, fetchPopularMovies } from './movieApi';

class MovieRepository {
  async getPopularMovies() {
    return fetchPopularMovies();
  }

  async getMovieTrailers(movieId) {
    return fetchMovieTrailers(movieId);
  }
}

export default new MovieRepository();
