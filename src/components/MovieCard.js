import React from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { buildPosterUrl, formatVote } from '../utils/helpers';

export default function MovieCard({ movie, onPress }) {
  const posterUrl = buildPosterUrl(movie.poster_path, 'w342');

  return (
    <Pressable style={styles.card} onPress={onPress}>
      {posterUrl ? (
        <Image source={{ uri: posterUrl }} style={styles.poster} resizeMode="cover" />
      ) : (
        <View style={[styles.poster, styles.placeholder]}>
          <Text style={styles.placeholderText}>No Image</Text>
        </View>
      )}
      <View style={styles.content}>
        <Text numberOfLines={2} style={styles.title}>
          {movie.title}
        </Text>
        <Text style={styles.meta}>⭐ {formatVote(movie.vote_average)}</Text>
        <Text numberOfLines={1} style={styles.meta}>
          {movie.release_date || 'Unknown release'}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    margin: 8,
    borderRadius: 14,
    overflow: 'hidden',
    backgroundColor: '#FFFFFF',
    elevation: 3,
    shadowColor: '#000000',
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
  },
  poster: {
    width: '100%',
    height: 220,
    backgroundColor: '#E5E7EB',
  },
  placeholder: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  placeholderText: {
    color: '#6B7280',
  },
  content: {
    padding: 12,
  },
  title: {
    fontSize: 15,
    fontWeight: '700',
    marginBottom: 6,
  },
  meta: {
    color: '#4B5563',
    fontSize: 13,
    marginBottom: 2,
  },
});
