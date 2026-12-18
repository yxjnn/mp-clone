import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Switch } from 'react-native';
import { useNavigation } from '@react-navigation/native';

export default function SettingsScreen({ navigation }) {
  const [theme, setTheme] = useState('system');
  const [playbackSpeed, setPlaybackSpeed] = useState(1.0);
  const [subtitleLanguage, setSubtitleLanguage] = useState('automatic');
  const navigationObj = useNavigation();

  const handleSave = () => {
    // Save preferences - in a real app, this would persist to storage
    Alert.alert('Saved', 'Your preferences have been saved.');
  };

  const themes = [
    { value: 'light', label: 'Light' },
    { value: 'dark', label: 'Dark' },
    { value: 'system', label: 'System' },
  ];

  const playbackSpeeds = [
    { value: 0.5, label: '0.5x' },
    { value: 1.0, label: '1x' },
    { value: 1.5, label: '1.5x' },
    { value: 2.0, label: '2x' },
  ];

  const subtitleLanguages = [
    { value: 'automatic', label: 'Automatic' },
    { value: 'english', label: 'English' },
    { value: 'spanish', label: 'Spanish' },
    { value: 'french', label: 'French' },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Theme</Text>
        {themes.map(({ value, label }) => (
          <TouchableOpacity
            key={value}
            onPress={() => setTheme(value)}
            style={themeStyle(value)}
          >
            <Text style={themeTextStyle(value)}>{label}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Playback speed</Text>
        {playbackSpeeds.map(({ value, label }) => (
          <TouchableOpacity
            key={value}
            onPress={() => setPlaybackSpeed(value)}
            style={speedStyle(value)}
          >
            <Text style={speedTextStyle(value)}>{label}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Subtitle language</Text>
        <View style={languageStyle}>
          {subtitleLanguages.map(({ value, label }) => (
            <TouchableOpacity
              key={value}
              onPress={() => setSubtitleLanguage(value)}
              style={languageItemStyle(value)}
            >
              <Text style={languageTextStyle(value)}>{label}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View style={styles.section}>
        <TouchableOpacity onPress={handleSave} style={saveBtn}>
          <Text style={saveBtnText}>Save preferences</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => navigation.goBack()} style={cancelBtn}>
          <Text style={cancelBtnText}>Cancel</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f0f0f',
  },
  section: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#3a3a3c',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  sectionTitle: {
    fontSize: 14,
    color: '#f5f5f5',
    marginBottom: 12,
  },
  languageStyle: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    padding: 4,
  },
  languageItemStyle: {
    padding: 4 8,
    borderRadius: 4,
    margin: 2,
    backgroundColor: theme === 'system' || theme === 'dark' ? '#2a2a2c' : '#3a3a3c',
  },
  languageTextStyle: {
    color: '#f5f5f5',
    fontSize: 12,
  },
  saveBtn: {
    padding: 12,
    backgroundColor: '#ff9800',
    alignItems: 'center',
    margin: 16,
    borderRadius: 4,
  },
  saveBtnText: {
    color: '#000',
    fontSize: 14,
    fontWeight: 'bold',
  },
  cancelBtn: {
    padding: 12,
    backgroundColor: '#2a2a2c',
    alignItems: 'center',
    margin: 16,
    borderRadius: 4,
  },
  cancelBtnText: {
    color: '#8c8c8e',
    fontSize: 14,
  },
  themeStyle: (selected) => ({
    padding: 8,
    borderRadius: 4,
    marginRight: 4,
    backgroundColor: selected === theme ? '#ff9800' : 'transparent',
  }),
  themeTextStyle: (selected) => ({
    color: selected === theme ? '#000' : '#f5f5f5',
    fontSize: 12,
  },
  speedStyle: (selected) => ({
    padding: 4 8,
    borderRadius: 4,
    marginRight: 4,
    backgroundColor: playbackSpeed === selected ? '#ff9800' : 'transparent',
  }),
  speedTextStyle: (selected) => ({
    color: playbackSpeed === selected ? '#000' : '#f5f5f5',
    fontSize: 12,
  }),
});