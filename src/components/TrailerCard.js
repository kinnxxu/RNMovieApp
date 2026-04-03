import React from 'react';
import { Linking, Pressable, StyleSheet, Text, View } from 'react-native';

function buildTrailerUrl(trailer) {
  if (trailer.site === 'YouTube' && trailer.key) {
    return `https://www.youtube.com/watch?v=${trailer.key}`;
  }

  return null;
}

export default function TrailerCard({ trailer }) {
  const url = buildTrailerUrl(trailer);

  const handlePress = async () => {
    if (!url) {
      return;
    }

    const supported = await Linking.canOpenURL(url);
    if (supported) {
      Linking.openURL(url);
    }
  };

  return (
    <Pressable style={styles.card} onPress={handlePress}>
      <View style={styles.thumbnail}>
        <Text style={styles.play}>▶</Text>
      </View>
      <Text style={styles.title} numberOfLines={2}>
        {trailer.name}
      </Text>
      <Text style={styles.subTitle}>{trailer.site || 'Unknown source'}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    minWidth: '48%',
    maxWidth: '48%',
    marginBottom: 12,
  },
  thumbnail: {
    height: 100,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#D1D5DB',
    marginBottom: 8,
  },
  play: {
    fontSize: 28,
  },
  title: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 4,
  },
  subTitle: {
    fontSize: 12,
    color: '#6B7280',
  },
});
