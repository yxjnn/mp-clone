import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';

export default function SettingsScreen({ navigation }) {
  const [theme, setTheme] = useState('system');
  const [playbackSpeed, setPlaybackSpeed] = useState(1.0);
  const [subtitleLanguage, setSubtitleLanguage] = useState('automatic');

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
        <View style={styles.row}>
          {themes.map(({ value, label }) => (
            <TouchableOpacity
              key={value}
              onPress={() => setTheme(value)}
              style={[styles.option, theme === value && styles.optionActive]}
            >
              <Text style={[styles.optionText, theme === value && styles.optionTextActive]}>{label}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Playback speed</Text>
        <View style={styles.row}>
          {playbackSpeeds.map(({ value, label }) => (
            <TouchableOpacity
              key={value}
              onPress={() => setPlaybackSpeed(value)}
              style={[styles.option, playbackSpeed === value && styles.optionActive]}
            >
              <Text style={[styles.optionText, playbackSpeed === value && styles.optionTextActive]}>{label}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Subtitle language</Text>
        <View style={styles.row}>
          {subtitleLanguages.map(({ value, label }) => (
            <TouchableOpacity
              key={value}
              onPress={() => setSubtitleLanguage(value)}
              style={[styles.option, subtitleLanguage === value && styles.optionActive]}
            >
              <Text style={[styles.optionText, subtitleLanguage === value && styles.optionTextActive]}>{label}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View style={styles.section}>
        <TouchableOpacity onPress={handleSave} style={styles.saveBtn}>
          <Text style={styles.saveBtnText}>Save preferences</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.cancelBtn}>
          <Text style={styles.cancelBtnText}>Cancel</Text>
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
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: 4,
  },
  option: {
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 4,
    margin: 2,
    backgroundColor: '#2a2a2c',
  },
  optionActive: {
    backgroundColor: '#ff9800',
  },
  optionText: {
    color: '#f5f5f5',
    fontSize: 12,
  },
  optionTextActive: {
    color: '#000',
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
});
