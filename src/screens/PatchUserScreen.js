import React, {useState} from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  Alert,
  ScrollView,
} from 'react-native';

import {patchUser} from '../services/UserService';

const PatchUserScreen = ({route, navigation}) => {
  const {user} = route.params;

  const [name, setName] = useState(user.name || '');
  const [avatar, setAvatar] = useState(user.avatar || '');
  const [loading, setLoading] = useState(false);

  const handlePatch = async () => {
    const updatedFields = {};

    if (name.trim() !== (user.name || '')) {
      updatedFields.name = name.trim();
    }

    if (avatar.trim() !== (user.avatar || '')) {
      updatedFields.avatar = avatar.trim();
    }

    if (Object.keys(updatedFields).length === 0) {
      Alert.alert('Validation', 'No changes to update');
      return;
    }

    if (
      (updatedFields.name !== undefined && !updatedFields.name) ||
      (updatedFields.avatar !== undefined && !updatedFields.avatar)
    ) {
      Alert.alert('Validation', 'Updated fields cannot be empty');
      return;
    }

    try {
      setLoading(true);

      await patchUser(user.id, updatedFields);

      navigation.navigate('Home', {
        shouldRefresh: true,
        refreshKey: Date.now(),
      });
    } catch (error) {
      Alert.alert('PATCH Error', error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled">
      <Text style={styles.heading}>Patch User #{user.id}</Text>
      <Text style={styles.info}>
        PATCH sends only the fields you change.
      </Text>

      <Text style={styles.label}>Name</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter name"
        placeholderTextColor="#9CA3AF"
        value={name}
        onChangeText={setName}
      />

      <Text style={styles.label}>Avatar URL</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter avatar URL"
        placeholderTextColor="#9CA3AF"
        value={avatar}
        onChangeText={setAvatar}
        autoCapitalize="none"
      />

      <TouchableOpacity
        style={styles.button}
        onPress={handlePatch}
        disabled={loading}>
        {loading ? (
          <ActivityIndicator color="#FFFFFF" />
        ) : (
          <Text style={styles.buttonText}>Update User (PATCH)</Text>
        )}
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  content: {
    padding: 20,
  },
  heading: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 8,
  },
  info: {
    color: '#6B7280',
    marginBottom: 24,
  },
  label: {
    fontSize: 15,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 8,
    paddingHorizontal: 12,
    height: 48,
    color: '#111827',
    marginBottom: 20,
  },
  button: {
    backgroundColor: '#9333EA',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 16,
  },
});

export default PatchUserScreen;
