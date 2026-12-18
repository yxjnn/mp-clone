import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Image, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';

export default function ProfileScreen({ navigation }) {
  const [name, setName] = useState('User');
  const [email, setEmail] = useState('user@example.com');
  const [isEditing, setIsEditing] = useState(false);
  const navigationObj = useNavigation();

  const handleLogout = () => {
    Alert.alert('Logged out', 'You have been successfully logged out.');
    navigationObj.navigate('Home');
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.profileHeader}>
        <Image source={require('../assets/icon.png')} style={styles.avatar} />
        <View style={styles.avatarDetails}>
          <Text style={styles.username}>{name}</Text>
          <Text style={styles.userEmail}>{email}</Text>
        </View>
      </View>

      {isEditing ? (
        <View style={styles.editSection}>
          <Text style={styles.editTitle}>Edit Profile</Text>
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Name</Text>
            <Text style={styles.input}>{name}</Text>
          </View>
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Email</Text>
            <Text style={styles.input}>{email}</Text>
          </View>
          <View style={styles.buttons}>
            <TouchableOpacity onPress={() => setIsEditing(false)} style={styles.cancelButton}>
              <Text style={styles.cancelText}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setIsEditing(false)} style={styles.saveButton}>
              <Text style={styles.saveText}>Save</Text>
            </TouchableOpacity>
          </View>
        </View>
      ) : (
        <View style={styles.viewSection}>
          <Text style={styles.viewTitle}>Profile</Text>
          <View style={styles.infoItem}>
            <Text style={styles.infoLabel}>Name</Text>
            <Text style={styles.infoValue}>{name}</Text>
          </View>
          <View style={styles.infoItem}>
            <Text style={styles.infoLabel}>Email</Text>
            <Text style={styles.infoValue}>{email}</Text>
          </View>
          <TouchableOpacity onPress={() => setIsEditing(true)} style={styles.editButton}>
            <Text style={styles.editText}>Edit</Text>
          </TouchableOpacity>
        </View>
      )}

      <View style={styles.divider} />

      <TouchableOpacity onPress={handleLogout} style={styles.logoutButton}>
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f0f0f',
  },
  profileHeader: {
    padding: 24,
    borderBottomWidth: 1,
    borderBottomColor: '#3a3a3c',
    backgroundColor: 'rgba(0,0,0,0.5)',
    alignItems: 'center',
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#3a3a3c',
    marginBottom: 8,
  },
  avatarDetails: {
    alignItems: 'center',
  },
  username: {
    color: '#f5f5f5',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 2,
  },
  userEmail: {
    color: '#8c8c8e',
    fontSize: 14,
  },
  editSection: {
    padding: 16,
    backgroundColor: 'rgba(0,0,0,0.5)',
    borderBottomWidth: 1,
    borderBottomColor: '#3a3a3c',
  },
  editTitle: {
    fontSize: 18,
    color: '#f5f5f5',
    marginBottom: 12,
  },
  inputGroup: {
    flexDirection: 'column',
    marginBottom: 12,
  },
  label: {
    color: '#8c8c8e',
    fontSize: 12,
    marginBottom: 4,
  },
  input: {
    color: '#f5f5f5',
    fontSize: 16,
    backgroundColor: '#2a2a2c',
    padding: 8,
    borderRadius: 4,
  },
  buttons: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: 8,
  },
  cancelButton: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    backgroundColor: '#2a2a2c',
    borderRadius: 4,
    marginRight: 8,
    flex: 1,
  },
  saveButton: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    backgroundColor: '#ff9800',
    borderRadius: 4,
    marginLeft: 8,
    flex: 1,
    color: '#000',
    fontWeight: 'bold',
  },
  viewSection: {
    padding: 16,
    backgroundColor: 'rgba(0,0,0,0.5)',
    borderBottomWidth: 1,
    borderBottomColor: '#3a3a3c',
  },
  viewTitle: {
    fontSize: 18,
    color: '#f5f5f5',
    marginBottom: 12,
  },
  infoItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  infoLabel: {
    color: '#8c8c8e',
    fontSize: 12,
  },
  infoValue: {
    color: '#f5f5f5',
    fontSize: 14,
  },
  editButton: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: '#ff9800',
    borderRadius: 4,
    marginVertical: 16,
  },
  editText: {
    color: '#ff9800',
    fontSize: 14,
  },
  divider: {
    height: 1,
    backgroundColor: '#3a3a3c',
    marginVertical: 16,
  },
  logoutButton: {
    padding: 12,
    backgroundColor: '#ff3b30',
    borderRadius: 4,
    marginVertical: 16,
  },
  logoutText: {
    color: '#fff',
    fontSize: 14,
    textAlign: 'center',
  },
});