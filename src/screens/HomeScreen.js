import React, {useState, useEffect, useCallback} from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  ActivityIndicator,
  StyleSheet,
  RefreshControl,
  TouchableOpacity,
  Image,
  Alert,
} from 'react-native';

import {getUsers, getUserById, deleteUser} from '../services/UserService';

const HomeScreen = ({navigation, route}) => {
  const [users, setUsers] = useState([]);
  const [displayedUsers, setDisplayedUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState('');
  const [searchText, setSearchText] = useState('');
  const [searchLoading, setSearchLoading] = useState(false);

  const fetchUsers = useCallback(async () => {
    try {
      setError('');
      const data = await getUsers();
      setUsers(data);
      setDisplayedUsers(data);
      setSearchText('');
    } catch (err) {
      setError(err.message || 'Failed to fetch users');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  useEffect(() => {
    if (route.params?.shouldRefresh) {
      setLoading(true);
      fetchUsers();
      navigation.setParams({
        shouldRefresh: undefined,
        refreshKey: undefined,
      });
    }
  }, [route.params?.shouldRefresh, route.params?.refreshKey, fetchUsers, navigation]);

  const onRefresh = () => {
    setRefreshing(true);
    fetchUsers();
  };

  const onRetry = () => {
    setLoading(true);
    fetchUsers();
  };

  const handleSearchChange = text => {
    setSearchText(text);
    setError('');

    if (!text.trim()) {
      setDisplayedUsers(users);
    }
  };

  const handleSearch = async () => {
    const query = searchText.trim();

    if (!query) {
      setDisplayedUsers(users);
      return;
    }

    if (/^\d+$/.test(query)) {
      try {
        setSearchLoading(true);
        setError('');
        const user = await getUserById(query);
        setDisplayedUsers([user]);
      } catch (err) {
        setDisplayedUsers([]);
        setError(err.message || 'User not found');
        Alert.alert('Search Error', err.message || 'User not found');
      } finally {
        setSearchLoading(false);
      }
      return;
    }

    const filtered = users.filter(user =>
      (user.name || '').toLowerCase().includes(query.toLowerCase()),
    );
    setDisplayedUsers(filtered);
  };

  const handleDelete = user => {
    Alert.alert(
      'Delete User',
      `Are you sure you want to delete "${user.name}"?`,
      [
        {text: 'Cancel', style: 'cancel'},
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              await deleteUser(user.id);
              Alert.alert('Success', 'User deleted successfully');
              setLoading(true);
              fetchUsers();
            } catch (err) {
              Alert.alert('Delete Error', err.message);
            }
          },
        },
      ],
    );
  };

  const renderUser = ({item}) => (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <Image source={{uri: item.avatar}} style={styles.avatar} />
        <View style={styles.cardInfo}>
          <Text style={styles.label}>ID: {item.id}</Text>
          <Text style={styles.name}>{item.name}</Text>
        </View>
      </View>

      <View style={styles.actionRow}>
        <TouchableOpacity
          style={[styles.actionButton, styles.editButton]}
          onPress={() => navigation.navigate('EditUser', {user: item})}>
          <Text style={styles.actionText}>Edit</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.actionButton, styles.patchButton]}
          onPress={() => navigation.navigate('PatchUser', {user: item})}>
          <Text style={styles.actionText}>PATCH</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.actionButton, styles.deleteButton]}
          onPress={() => handleDelete(item)}>
          <Text style={styles.actionText}>Delete</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#2563EB" />
        <Text style={styles.message}>Loading users...</Text>
      </View>
    );
  }

  if (error && users.length === 0) {
    return (
      <View style={styles.center}>
        <Text style={styles.error}>{error}</Text>
        <TouchableOpacity style={styles.retryButton} onPress={onRetry}>
          <Text style={styles.retryButtonText}>Retry</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={displayedUsers}
        keyExtractor={item => item.id.toString()}
        renderItem={renderUser}
        keyboardShouldPersistTaps="handled"
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        ListHeaderComponent={
          <View>
            <TouchableOpacity
              style={styles.createButton}
              onPress={() => navigation.navigate('CreateUser')}>
              <Text style={styles.createButtonText}>+ Create User</Text>
            </TouchableOpacity>

            <Text style={styles.heading}>
              Users ({displayedUsers.length})
            </Text>

            <Text style={styles.sectionTitle}>Search</Text>
            <View style={styles.searchRow}>
              <TextInput
                style={styles.searchInput}
                placeholder="Search by name or ID"
                placeholderTextColor="#9CA3AF"
                value={searchText}
                onChangeText={handleSearchChange}
                onSubmitEditing={handleSearch}
              />
              <TouchableOpacity
                style={styles.searchButton}
                onPress={handleSearch}
                disabled={searchLoading}>
                {searchLoading ? (
                  <ActivityIndicator color="#FFFFFF" />
                ) : (
                  <Text style={styles.actionText}>Search</Text>
                )}
              </TouchableOpacity>
            </View>

            {!!error && (
              <View style={styles.errorContainer}>
                <Text style={styles.error}>{error}</Text>
                <TouchableOpacity onPress={onRetry}>
                  <Text style={styles.retry}>Retry</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>
        }
        ListEmptyComponent={
          !error ? (
            <Text style={styles.message}>No users available.</Text>
          ) : null
        }
        contentContainerStyle={styles.listContent}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  listContent: {
    padding: 16,
  },
  createButton: {
    backgroundColor: '#16A34A',
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 16,
  },
  createButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  heading: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 8,
  },
  searchRow: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  searchInput: {
    flex: 1,
    height: 44,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 8,
    paddingHorizontal: 12,
    color: '#111827',
    marginRight: 8,
  },
  searchButton: {
    backgroundColor: '#2563EB',
    paddingHorizontal: 16,
    justifyContent: 'center',
    borderRadius: 8,
    minWidth: 80,
    alignItems: 'center',
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 8,
    padding: 14,
    marginBottom: 12,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#E5E7EB',
    marginRight: 12,
  },
  cardInfo: {
    flex: 1,
  },
  label: {
    fontSize: 12,
    color: '#6B7280',
    marginBottom: 2,
  },
  name: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#111827',
  },
  actionRow: {
    flexDirection: 'row',
  },
  actionButton: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 6,
    alignItems: 'center',
    marginHorizontal: 3,
  },
  editButton: {
    backgroundColor: '#2563EB',
  },
  patchButton: {
    backgroundColor: '#9333EA',
  },
  deleteButton: {
    backgroundColor: '#DC2626',
  },
  actionText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 12,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 24,
  },
  message: {
    textAlign: 'center',
    color: '#6B7280',
    marginTop: 12,
  },
  errorContainer: {
    padding: 12,
    alignItems: 'center',
    marginBottom: 12,
  },
  error: {
    color: '#DC2626',
    textAlign: 'center',
    marginBottom: 8,
  },
  retry: {
    color: '#2563EB',
    fontWeight: 'bold',
  },
  retryButton: {
    backgroundColor: '#2563EB',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
    marginTop: 8,
  },
  retryButtonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 15,
  },
});

export default HomeScreen;
