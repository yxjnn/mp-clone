import React, { useState } from 'react';
import { View, Text, TextInput, FlatList, TouchableOpacity, StyleSheet, ScrollView, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';

export default function SearchScreen({ navigation }) {
  const [query, setQuery] = useState('');
  const [videos, setVideos] = useState([
    { id: '1', title: 'Intro to React', duration: '10:32' },
    { id: '2', title: 'Tailwind CSS Basics', duration: '15:45' },
    { id: '3', title: 'JavaScript Tips', duration: '8:20' },
    { id: '4', title: 'Node.js Setup', duration: '12:10' },
    { id: '5', title: 'CSS Grid Guide', duration: '9:55' },
    { id: '6', title: 'TypeScript Deep Dive', duration: '18:40' },
    { id: '7', title: 'API Routes in Next.js', duration: '14:20' },
    { id: '8', title: 'Deployment Checklist', duration: '6:80' },
  ]);

  const [filter, setFilter] = useState('all');

  const displayedVideos = [...videos].filter(video =>
    video.title.toLowerCase().includes(query.toLowerCase())
  );

  const filteredVideos = displayedVideos.filter(video => {
    if (filter === 'all') return true;
    if (filter === 'watched') return true; // simplified - just show all for now
    if (filter === 'unwatched') return true;
    return true;
  });

  const handleSearchPress = () => {
    if (!query.trim()) {
      Alert.alert('Enter search term', 'Please type something to search.');
      return;
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.searchBox}>
        <TextInput
          placeholder="Search videos..."
          value={query}
          onChangeText={setQuery}
          style={styles.inputStyle}
          onSubmitEditing={handleSearchPress}
          returnKeyType="search"
        />
        <TouchableOpacity onPress={handleSearchPress} style={styles.clearBtn}>
          <Text style={styles.clearBtnText}>✕</Text>
        </TouchableOpacity>
      </View>

      {filteredVideos.length === 0 && query.trim().length > 0 ? (
        <Text style={styles.noResults}>No videos found matching "{query}".</Text>
      ) : null}

      <FlatList
        data={filteredVideos}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.videoCard}
            onPress={() => navigation.navigate('Playback', { id: item.id })}
          >
            <View style={styles.thumbnailPlaceholder} />
            <View style={styles.videoInfo}>
              <Text style={styles.videoTitle}>{item.title}</Text>
              <Text style={styles.videoDuration}>{item.duration}</Text>
            </View>
          </TouchableOpacity>
        )}
        keyExtractor={item => item.id}
        numColumns={2}
        horizontal={false}
        contentContainerStyle={styles.grid}
      />

      {filter !== 'all' && (
        <View style={styles.filterPill}>
          <Text style={styles.filterPillText}>
            Showing {filteredVideos.length} of {displayedVideos.length} videos (filtered by {filter})
          </Text>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f0f0f',
  },
  searchBox: {
    padding: 16,
    backgroundColor: 'rgba(0,0,0,0.5)',
    borderBottomWidth: 1,
    borderBottomColor: '#3a3a3c',
  },
  inputStyle: {
    width: '80%',
    height: 40,
    backgroundColor: '#1a1a1a',
    borderRadius: 20,
    paddingVertical: 0,
    paddingHorizontal: 16,
    color: '#f5f5f5',
    fontSize: 14,
  },
  clearBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#ff9800',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 16,
  },
  clearBtnText: {
    color: '#000',
    fontSize: 20,
  },
  noResults: {
    color: '#8c8c8e',
    fontSize: 14,
    margin: 24,
    textAlign: 'center',
  },
  filterPill: {
    margin: 16,
    padding: 8,
    borderRadius: 4,
    backgroundColor: '#1a1a1a',
  },
  filterPillText: {
    color: '#8c8c8e',
    fontSize: 12,
  },
  videoCard: {
    backgroundColor: '#1a1a1a',
    borderRadius: 8,
    overflow: 'hidden',
    margin: 8,
    marginBottom: 16,
  },
  thumbnailPlaceholder: {
    width: '100%',
    aspectRatio: 16/9,
    height: 120,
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
  videoDuration: {
    fontSize: 10,
    color: '#8c8c8e',
    marginTop: 4,
  },
  grid: {
    padding: 16,
  },
});