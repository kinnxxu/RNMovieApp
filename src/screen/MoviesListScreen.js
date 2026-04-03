import React, { useEffect } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import MovieCard from '../components/MovieCard';
import LoadingState from '../components/LoadingState';
import ErrorState from '../components/ErrorState';
import { useMovies } from '../context/MoviesContext';

export default function MoviesListScreen({ navigation }) {
  const { movies, moviesLoading, moviesError, loadMovies } = useMovies();

  useEffect(() => {
    loadMovies();
  }, [loadMovies]);

  if (moviesLoading && !movies.length) {
    return <LoadingState />;
  }

  if (moviesError && !movies.length) {
    return <ErrorState message={moviesError} onRetry={loadMovies} />;
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={movies}
        numColumns={2}
        keyExtractor={item => String(item.id)}
        contentContainerStyle={styles.contentContainer}
        renderItem={({ item }) => (
          <MovieCard
            movie={item}
            onPress={() => navigation.navigate('MovieDetail', { movie: item })}
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
  },
  contentContainer: {
    padding: 8,
  },
});
