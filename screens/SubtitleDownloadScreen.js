import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, ScrollView, Alert, ActivityIndicator } from 'react-native';
import { useNavigation } from '@react-navigation/native';

export default function SubtitleDownloadScreen({ route, navigation }) {
  const { videoId } = route.params;
  const [subtitles, setSubtitles] = useState([]);
  const [status, setStatus] = useState('loading'); // loading, loaded, empty, error
  const [loading, setLoading] = useState(true);
  const navigationObj = useNavigation();

  // Simulate subtitle data fetch
  useEffect(() => {
    const mockSubtitles = [
      { id: '1', language: 'english', file: 'english.srt', downloaded: false },
      { id: '2', language: 'spanish', file: 'spanish.srt', downloaded: false },
      { id: '3', language: 'french', file: 'french.srt', downloaded: true },
    ];

    setSubtitles(mockSubtitles);
    setStatus(mockSubtitles.length > 0 ? 'loaded' : 'empty');
    setLoading(false);
  }, [videoId]);

  const renderSubtitle = ({ item }) => {
    const isDownloaded = item.downloaded;
    return (
      <View style={styles.subtitleItem}>
        <View style={styles.languageBox}>
          <Text style={styles.languageText}>{item.language}</Text>
        </View>
        <View style={styles.downloadBox}>
          {isDownloaded ? (
            <Text style={styles.downloadedText}>Downloaded</Text>
          ) : (
            <TouchableOpacity onPress={() => downloadSubtitle(item)} style={styles.downloadButton}>
              <Text style={styles.downloadText}>Download</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
    );
  };

  const downloadSubtitle = (item) => {
    setLoading(true);
    // Simulate download
    setTimeout(() => {
      setSubtitles(prev => prev.map(s => s.id === item.id ? { ...s, downloaded: true } : s));
      setStatus('loaded');
      setLoading(false);
      Alert.alert('Success', `Subtitle ${item.language} downloaded`);
    }, 1500);
  };

  if (loading) {
    return (
      <ScrollView style={styles.container}>
        <ActivityIndicator size="large" color="#ff9800" />
      </ScrollView>
    );
  }

  if (status === 'error') {
    return (
      <ScrollView style={styles.container}>
        <Text style={styles.errorText}>Error loading subtitles. Try again.</Text>
        <TouchableOpacity onPress={() => setStatus('loading')} style={styles.retryButton}>
          <Text style={styles.retryText}>Retry</Text>
        </TouchableOpacity>
      </ScrollView>
    );
  }

  if (status === 'empty') {
    return (
      <ScrollView style={styles.container}>
        <Text style={styles.emptyText}>No subtitles available for this video.</Text>
      </ScrollView>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerText}>Subtitles</Text>
        <TouchableOpacity onPress={() => navigationObj.goBack()} style={styles.closeButton}>
          <Text style={styles.closeText}>&times;</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={subtitles}
        renderItem={renderSubtitle}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
      />

      <View style={styles.actionBar}>
        <TouchableOpacity onPress={() => navigationObj.goBack()} style={styles.cancelButton}>
          <Text style={styles.cancelText}>Cancel</Text>
        </TouchableOpacity>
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
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#3a3a3c',
    backgroundColor: 'rgba(0,0,0,0.5)',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerText: {
    color: '#f5f5f5',
    fontSize: 18,
  },
  closeButton: {
    padding: 4,
  },
  closeText: {
    color: '#8c8c8e',
    fontSize: 20,
  },
  subtitleItem: {
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#3a3a3c',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  languageBox: {
    flex: 1,
  },
  languageText: {
    color: '#f5f5f5',
    fontSize: 14,
  },
  downloadBox: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 8,
  },
  downloadedText: {
    color: '#34c75f',
    fontSize: 12,
    marginRight: 4,
  },
  downloadButton: {
    paddingVertical: 4,
    paddingHorizontal: 8,
    backgroundColor: '#ff9800',
    borderRadius: 4,
  },
  downloadText: {
    color: '#000',
    fontSize: 12,
  },
  list: {
    padding: 16,
  },
  actionBar: {
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: '#3a3a3c',
    backgroundColor: 'rgba(0,0,0,0.5)',
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  cancelButton: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    backgroundColor: '#2a2a2c',
    borderRadius: 4,
  },
  cancelText: {
    color: '#f5f5f5',
    fontSize: 14,
  },
  errorText: {
    color: '#ff3b30',
    fontSize: 14,
    margin: 16,
    textAlign: 'center',
  },
  retryButton: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    backgroundColor: '#ff9800',
    borderRadius: 4,
    margin: 16,
    alignSelf: 'center',
  },
  retryText: {
    color: '#000',
    fontSize: 14,
  },
  emptyText: {
    color: '#8c8c8e',
    fontSize: 14,
    margin: 24,
    textAlign: 'center',
  },
});