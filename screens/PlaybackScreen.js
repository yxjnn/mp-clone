import React, { useState } from 'react';
import { View, Text, TouchableOpacity, FlatList, StyleSheet, ScrollView, Alert, Dimensions } from 'react-native';
import { Icon } from '@expo-vector-icons';

export default function PlaybackScreen({ route, navigation }) {
  const { id } = route.params;
  const [video playing, setPlaying] = useState(true);
  const [subtitleLanguage, setSubtitleLanguage] = useState('automatic');
  const [progress, setProgress] = useState(0);
  const { width } = Dimensions.get('window');

  const videos = [
    { id: '1', title: 'Intro to React', source: require('../assets/placeholder.svg'), duration: '10:32' },
    { id: '2', title: 'Tailwind CSS Basics', source: require('../assets/placeholder.svg'), duration: '15:45' },
    { id: '3', title: 'JavaScript Tips', source: require('../assets/placeholder.svg'), duration: '8:20' },
  ];

  const video = videos.find(v => v.id === id);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
      <Icon name="arrow-left" size={24} color="#8c8c8e" />
    </TouchableOpacity>
        <Text style={styles.headerTitle}>{video ? video.title : 'Video'}</Text>
        <Text style={styles.headerSubtitle}>MP</Text>
      </View>

      <View style={styles.player}>
        <Image
          source={video.source}
          style={styles.video}
          resizeMode="cover"
        />
        <View style={controls}>
          <TouchableOpacity onPress={() => setPlaying(!playing)} style={playBtn}>
            <Icon name={playing ? 'pause' : 'play'} size={36} color="#fff" />
          </TouchableOpacity>
          <View style={progressBar}>
            <View style={{ width: progress, height: 4, backgroundColor: '#ff9800' }} />
          </View>
          <Text style={progressText}>{Math.round(progress)}%</Text>
        </View>
          <TouchableOpacity onPress={() => navigation.navigate('Library')} style={btnStyle}>
            <Icon name="grid" size={20} color="#fff" />
          </TouchableOpacity>
          <TouchableOpacity onPress={() => navigation.navigate('Settings')} style={btnStyle}>
            <Icon name="settings" size={20} color="#fff" />
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.subtitleSection}>
        <Text style={styles.subtitleLabel}>Subtitles</Text>
        <FlatList
          data={['automatic', 'english', 'spanish', 'french']}
          keyExtractor={(item, index) => item}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={subStyles(item === subtitleLanguage)}
              onPress={() => setSubtitleLanguage(item)}
            >
              <Text style={subTitleStyle}>{item}</Text>
            </TouchableOpacity>
          )}
        />
      </View>

      <View style={styles.speedSection}>
        <Text style={styles.speedLabel}>Speed</Text>
        <View style={speedButtons}>
          <TouchableOpacity onPress={() => setProgress((progress) => Math.max(0, progress - 0.5))} style={speedBtn}>
            <Text style={speedText}>0.5x</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={} style={[speedBtn, { backgroundColor: '#ff9800' }]}>
            <Text style={speedText}>1x</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => setProgress((progress) => Math.min(2, progress + 0.5))} style={speedBtn}>
            <Text style={speedText}>1.5x</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => setProgress(2)} style={speedBtn}>
            <Text style={speedText}>2x</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f0f0f',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#3a3a3c',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  headerTitle: {
    color: '#f5f5f5',
    fontSize: 18,
    marginLeft: 8,
  },
  headerSubtitle: {
    color: '#8c8c8e',
    fontSize: 12,
    marginLeft: 8,
  },
  player: {
    backgroundColor: '#000',
    flex: 1,
  },
  video: {
    width: '100%',
    height: Dimensions.get('window').height * 0.5,
  },
  controls: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(0,0,0,0.8)',
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  playBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#ff9800',
    justifyContent: 'center',
    alignItems: 'center',
  },
  progressBar: {
    width: '60%',
    height: 4,
    backgroundColor: '#3a3a3c',
    borderRadius: 2,
    overflow: 'hidden',
  },
  progressText: {
    color: '#f5f5f5',
    fontSize: 12,
    marginLeft: 16,
  },
  btnStyle: {
    color: '#fff',
  },
  subtitleSection: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#3a3a3c',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  subtitleLabel: {
    fontSize: 12,
    color: '#f5f5f5',
    marginBottom: 8,
  },
  speedSection: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#3a3a3c',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  speedLabel: {
    fontSize: 12,
    color: '#f5f5f5',
    marginBottom: 8,
  },
  speedButtons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  speedBtn: {
    minWidth: 40,
    padding: 4,
    borderRadius: 4,
    backgroundColor: '#2a2a2c',
  },
  speedText: {
    color: '#f5f5f5',
    fontSize: 10,
    textAlign: 'center',
  },
  subStyles: {
    selected: { color: '#ff9800' },
    notSelected: { color: '#8c8c8e' },
  },
  subTitleStyle: {
    fontSize: 12,
  },
});