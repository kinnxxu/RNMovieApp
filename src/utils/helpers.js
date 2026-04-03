import { TMDB_IMAGE_BASE_URL } from '../config/api';

export function buildPosterUrl(path, size = 'w500') {
  if (!path) {
    return null;
  }

  return `${TMDB_IMAGE_BASE_URL}/${size}${path}`;
}

export function formatVote(voteAverage) {
  if (voteAverage === undefined || voteAverage === null) {
    return 'N/A';
  }

  return Number(voteAverage).toFixed(1);
}
