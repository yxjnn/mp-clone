import React, { useState } from 'react';
import { View, Text, TouchableOpacity, FlatList, StyleSheet, ScrollView, Image } from 'react-native';

export default function PlaybackScreen({ route, navigation }) {
  const { id } = route.params;
  const [playing, setPlaying] = useState(true);
  const [subtitleLanguage, setSubtitleLanguage] = useState('automatic');
  const [progress, setProgress] = useState(0);
  const [speed, setSpeed] = useState(1);

  const videos = [
    { id: '1', title: 'Intro to React', source: require('../assets/icon.png'), duration: '10:32' },
    { id: '2', title: 'Tailwind CSS Basics', source: require('../assets/icon.png'), duration: '15:45' },
    { id: '3', title: 'JavaScript Tips', source: require('../assets/icon.png'), duration: '8:20' },
  ];

  const video = videos.find(v => v.id === id) || videos[0];

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backIcon}>‹</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{video ? video.title : 'Video'}</Text>
        <Text style={styles.headerSubtitle}>MP</Text>
      </View>

      <View style={styles.player}>
        <Image source={video.source} style={styles.videoImage} resizeMode="cover" />
        <View style={styles.playerActions}>
          <TouchableOpacity onPress={() => navigation.navigate('Library')} style={styles.actionBtn}>
            <Text style={styles.actionIcon}>▦</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => navigation.navigate('Settings')} style={styles.actionBtn}>
            <Text style={styles.actionIcon}>⚙</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.controls}>
          <TouchableOpacity onPress={() => setPlaying(p => !p)} style={styles.playBtn}>
            <Text style={styles.playIcon}>{playing ? '⏸' : '▶'}</Text>
          </TouchableOpacity>
          <View style={styles.progressBar}>
            <View style={{ width: `${progress}%`, height: 4, backgroundColor: '#ff9800' }} />
          </View>
          <Text style={styles.progressText}>{Math.round(progress)}%</Text>
        </View>
      </View>

      <View style={styles.subtitleSection}>
        <Text style={styles.subtitleLabel}>Subtitles</Text>
        <FlatList
          data={['automatic', 'english', 'spanish', 'french']}
          keyExtractor={(item) => item}
          scrollEnabled={false}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={[styles.subBtn, item === subtitleLanguage && styles.subBtnActive]}
              onPress={() => setSubtitleLanguage(item)}
            >
              <Text style={[styles.subTitleStyle, item === subtitleLanguage && styles.subTitleActive]}>
                {item}
              </Text>
            </TouchableOpacity>
          )}
        />
      </View>

      <View style={styles.speedSection}>
        <Text style={styles.speedLabel}>Speed ({speed}x)</Text>
        <View style={styles.speedButtons}>
          {[0.5, 1, 1.5, 2].map(value => (
            <TouchableOpacity
              key={value}
              onPress={() => setSpeed(value)}
              style={[styles.speedBtn, speed === value && styles.speedBtnActive]}
            >
              <Text style={styles.speedText}>{value}x</Text>
            </TouchableOpacity>
          ))}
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
  backIcon: {
    color: '#f5f5f5',
    fontSize: 28,
    marginRight: 8,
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
  },
  videoImage: {
    width: '100%',
    height: 220,
  },
  playerActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    paddingHorizontal: 16,
    paddingTop: 8,
  },
  actionBtn: {
    padding: 8,
    marginLeft: 8,
  },
  actionIcon: {
    color: '#fff',
    fontSize: 20,
  },
  controls: {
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
  playIcon: {
    color: '#fff',
    fontSize: 20,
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
  subBtn: {
    paddingVertical: 6,
    paddingHorizontal: 8,
    borderRadius: 4,
    marginBottom: 4,
    backgroundColor: '#2a2a2c',
  },
  subBtnActive: {
    backgroundColor: '#ff9800',
  },
  subTitleStyle: {
    fontSize: 12,
    color: '#8c8c8e',
  },
  subTitleActive: {
    color: '#000',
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
  speedBtnActive: {
    backgroundColor: '#ff9800',
  },
  speedText: {
    color: '#f5f5f5',
    fontSize: 10,
    textAlign: 'center',
  },
});
