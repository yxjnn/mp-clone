import React, { useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, ScrollView, Switch } from 'react-native';
import { useNavigation } from '@react-navigation/native';

export default function LibraryScreen({ navigation }) {
  const [videos, setVideos] = useState([
    { id: '1', title: 'Intro to React', duration: '10:32', progress: 45, watched: true },
    { id: '2', title: 'Tailwind CSS Basics', duration: '15:45', progress: 12, watched: false },
    { id: '3', title: 'JavaScript Tips', duration: '8:20', progress: 78, watched: true },
    { id: '4', title: 'Node.js Setup', duration: '12:10', progress: 0, watched: false },
    { id: '5', title: 'CSS Grid Guide', duration: '9:55', progress: 33, watched: false },
  ]);

  const [filter, setFilter] = useState('all');

  const filteredVideos = videos.filter(video => {
    if (filter === 'all') return true;
    if (filter === 'watched') return video.watched;
    if (filter === 'unwatched') return !video.watched;
    return true;
  });

  const renderVideo = ({ item }) => (
    <TouchableOpacity
      style={styles.videoCard}
      onPress={() => navigation.navigate('Playback', { id: item.id })}
    >
      <View style={styles.thumbnailContainer}>
        <View style={styles.thumbnailPlaceholder} />
      </View>
      <View style={styles.videoInfo}>
        <Text style={styles.videoTitle}>{item.title}</Text>
        <Text style={styles.videoMeta}>
          {item.duration} • {Math.round(item.progress)}% complete
        </Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Library</Text>
        <Text style={styles.headerSubtitle}>Manage your videos</Text>
      </View>

      <View style={styles.filters}>
        <TouchableOpacity onPress={() => setFilter('all')} style={[styles.filterStyle, filter === 'all' && styles.filterActive]}>
          <Text style={styles.filterText}>All</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => setFilter('watched')} style={[styles.filterStyle, filter === 'watched' && styles.filterActive]}>
          <Text style={styles.filterText}>Watched</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => setFilter('unwatched')} style={[styles.filterStyle, filter === 'unwatched' && styles.filterActive]}>
          <Text style={styles.filterText}>Unwatched</Text>
        </TouchableOpacity>
      </View>

      {filteredVideos.length === 0 ? (
        <Text style={styles.emptyState}>No videos found.</Text>
      ) : (
        <FlatList
          data={filteredVideos}
          renderItem={renderVideo}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.grid}
        />
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f0f0f',
  },
  header: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#3a3a3c',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#f5f5f5',
  },
  headerSubtitle: {
    fontSize: 12,
    color: '#8c8c8e',
    marginTop: 4,
  },
  filters: {
    flexDirection: 'row',
    padding: 16,
    backgroundColor: 'rgba(0,0,0,0.5)',
    borderBottomWidth: 1,
    borderBottomColor: '#3a3a3c',
  },
  filterStyle: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 4,
    marginRight: 8,
  },
  filterActive: {
    backgroundColor: '#ff9800',
  },
  filterText: {
    color: '#f5f5f5',
    fontSize: 12,
  },
  emptyState: {
    color: '#8c8c8e',
    fontSize: 14,
    margin: 24,
    textAlign: 'center',
  },
  videoCard: {
    backgroundColor: '#1a1a1a',
    borderRadius: 8,
    overflow: 'hidden',
    margin: 8,
  },
  thumbnailPlaceholder: {
    width: '100%',
    aspectRatio: 16/9,
    height: 100,
    backgroundColor: '#3a3a3c',
  },
  videoInfo: {
    padding: 8,
  },
  videoTitle: {
    fontSize: 12,
    color: '#f5f5f5',
    lineHeight: 14,
  },
  videoMeta: {
    fontSize: 10,
    color: '#8c8c8e',
    marginTop: 4,
  },
  grid: {
    padding: 16,
  },
});