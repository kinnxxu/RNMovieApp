import React, { useEffect, useMemo } from 'react';
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import LoadingState from '../components/LoadingState';
import ErrorState from '../components/ErrorState';
import TrailerCard from '../components/TrailerCard';
import { useMovies } from '../context/MoviesContext';
import { buildPosterUrl, formatVote } from '../utils/helpers';

export default function MovieDetailScreen({ route }) {
  const { movie } = route.params;
  const {
    trailersByMovie,
    trailersLoadingByMovie,
    trailersErrorByMovie,
    loadTrailers,
  } = useMovies();

  useEffect(() => {
    loadTrailers(movie.id);
  }, [loadTrailers, movie.id]);

  const trailers = useMemo(() => trailersByMovie[movie.id] || [], [trailersByMovie, movie.id]);
  const loading = !!trailersLoadingByMovie[movie.id];
  const error = trailersErrorByMovie[movie.id];
  const heroImage = buildPosterUrl(movie.backdrop_path || movie.poster_path, 'w780');

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      {heroImage ? <Image source={{ uri: heroImage }} style={styles.heroImage} /> : null}

      <Text style={styles.title}>{movie.title}</Text>

      <View style={styles.metaRow}>
        <Text style={styles.metaText}>⭐ {formatVote(movie.vote_average)}</Text>
        <Text style={styles.metaText}>{movie.release_date || 'Unknown release'}</Text>
      </View>

      <Text style={styles.sectionTitle}>Overview</Text>
      <Text style={styles.description}>{movie.overview || 'No description available.'}</Text>

      <Text style={styles.sectionTitle}>Trailers</Text>

      {loading && !trailers.length ? <LoadingState /> : null}
      {error && !trailers.length ? <ErrorState message={error} onRetry={() => loadTrailers(movie.id)} /> : null}
      {!loading && !error && !trailers.length ? (
        <View style={styles.emptyState}>
          <Text style={styles.emptyText}>No trailer available</Text>
        </View>
      ) : null}

      <View style={styles.trailerGrid}>
        {trailers.slice(0, 4).map(trailer => (
          <TrailerCard key={trailer.id || trailer.key} trailer={trailer} />
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  contentContainer: {
    paddingBottom: 24,
  },
  heroImage: {
    width: '100%',
    height: 220,
    backgroundColor: '#E5E7EB',
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 8,
  },
  metaRow: {
    flexDirection: 'row',
    gap: 16,
    paddingHorizontal: 16,
    paddingBottom: 12,
  },
  metaText: {
    fontSize: 15,
    color: '#4B5563',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 8,
  },
  description: {
    fontSize: 15,
    lineHeight: 24,
    color: '#1F2937',
    paddingHorizontal: 16,
  },
  trailerGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 8,
  },
  emptyState: {
    paddingHorizontal: 16,
    paddingTop: 8,
  },
  emptyText: {
    color: '#6B7280',
    fontSize: 15,
  },
});
