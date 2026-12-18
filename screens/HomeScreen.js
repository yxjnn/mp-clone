import React, { useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, Image, StyleSheet, ScrollView, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';

export default function HomeScreen({ navigation }) {
  const [videos, setVideos] = useState([
    { id: '1', title: 'Intro to React', thumbnail: require('../assets/placeholder.svg'), duration: '10:32' },
    { id: '2', title: 'Tailwind CSS Basics', thumbnail: require('../assets/placeholder.svg'), duration: '15:45' },
    { id: '3', title: 'JavaScript Tips', thumbnail: require('../assets/placeholder.svg'), duration: '8:20' },
  ]);

  const renderVideo = ({ item }) => (
    <TouchableOpacity
      style={styles.videoCard}
      onPress={() => navigation.navigate('Playback', { id: item.id })}
    >
      <Image
        source={item.thumbnail}
        style={styles.thumbnail}
        resizeMode="cover"
      />
      <View style={styles.videoInfo}>
        <Text style={styles.videoTitle}>{item.title}</Text>
        <Text style={styles.videoDuration}>{item.duration}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>MP</Text>
        <Text style={styles.headerSubtitle}>Free video player</Text>
      </View>
      
      {videos.length === 0 ? (
        <Text style={styles.emptyState}>No videos found. Add some to your library.</Text>
      ) : (
        <FlatList
          data={videos}
          renderItem={renderVideo}
          keyExtractor={item => item.id}
          horizontal={false}
          numColumns={2}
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
  videoCard: {
    backgroundColor: '#1a1a1a',
    borderRadius: 8,
    overflow: 'hidden',
    margin: 8,
  },
  thumbnail: {
    width: '100%',
    aspectRatio: 16/9,
    height: 150,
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
  emptyState: {
    color: '#8c8c8e',
    fontSize: 14,
    margin: 24,
    textAlign: 'center',
  },
  grid: {
    padding: 16,
  },
});