import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Image,
  Alert,
  ActivityIndicator,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as MediaLibrary from 'expo-media-library';
import * as FileSystem from 'expo-file-system';
import { Ionicons } from '@expo/vector-icons';

interface MediaFile {
  id: string;
  filename: string;
  uri: string;
  mediaType: MediaLibrary.MediaTypeValue;
  creationTime: number;
  modificationTime: number;
  duration: number;
  width: number;
  height: number;
  fileSize?: number;
}

const { width } = Dimensions.get('window');
const ITEM_SIZE = (width - 60) / 3;

export default function MediaCleanupScreen(): React.JSX.Element {
  const [mediaFiles, setMediaFiles] = useState<MediaFile[]>([]);
  const [loading, setLoading] = useState(true);
  const [permissionStatus, setPermissionStatus] = useState<MediaLibrary.PermissionStatus>();
  const [selectedFiles, setSelectedFiles] = useState<Set<string>>(new Set());
  const [sortBy, setSortBy] = useState<'size' | 'date'>('size');

  useEffect(() => {
    requestPermissionAndLoadMedia();
  }, []);

  const requestPermissionAndLoadMedia = async () => {
    try {
      const { status } = await MediaLibrary.requestPermissionsAsync();
      setPermissionStatus(status);

      if (status === 'granted') {
        await loadMediaFiles();
      }
    } catch (error) {
      console.error('Error requesting permissions:', error);
      Alert.alert('Error', 'Failed to request media permissions');
    }
  };

  const loadMediaFiles = async () => {
    try {
      setLoading(true);
      
      // Get media files from library
      const media = await MediaLibrary.getAssetsAsync({
        first: 1000, // Load first 1000 files
        mediaType: ['photo', 'video'],
        sortBy: 'creationTime',
      });

      // Get file sizes and proper URIs
      const filesWithSize = await Promise.all(
        media.assets.map(async (asset) => {
          try {
            const assetInfo = await MediaLibrary.getAssetInfoAsync(asset);
            let fileSize = 0;
            let displayUri = asset.uri;
            
            if (assetInfo.localUri) {
              const fileInfo = await FileSystem.getInfoAsync(assetInfo.localUri);
              fileSize = fileInfo.exists ? (fileInfo as any).size : 0;
              // Use localUri for display if available, as it's more reliable
              displayUri = assetInfo.localUri;
            }

            return {
              ...asset,
              uri: displayUri, // Override with the proper displayable URI
              fileSize,
            } as MediaFile;
          } catch (error) {
            console.error('Error getting file size for asset:', asset.id, error);
            return {
              ...asset,
              fileSize: 0,
            } as MediaFile;
          }
        })
      );

      // Sort by file size (largest first)
      const sortedFiles = filesWithSize.sort((a, b) => (b.fileSize || 0) - (a.fileSize || 0));
      setMediaFiles(sortedFiles);
    } catch (error) {
      console.error('Error loading media files:', error);
      Alert.alert('Error', 'Failed to load media files');
    } finally {
      setLoading(false);
    }
  };

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const toggleFileSelection = (id: string) => {
    const newSelection = new Set(selectedFiles);
    if (newSelection.has(id)) {
      newSelection.delete(id);
    } else {
      newSelection.add(id);
    }
    setSelectedFiles(newSelection);
  };

  const deleteSelectedFiles = async () => {
    if (selectedFiles.size === 0) {
      Alert.alert('No Selection', 'Please select files to delete');
      return;
    }

    Alert.alert(
      'Confirm Delete',
      `Are you sure you want to delete ${selectedFiles.size} file(s)? This action cannot be undone.`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              await MediaLibrary.deleteAssetsAsync(Array.from(selectedFiles));
              setSelectedFiles(new Set());
              await loadMediaFiles(); // Refresh the list
              Alert.alert('Success', 'Selected files have been deleted');
            } catch (error) {
              console.error('Error deleting files:', error);
              Alert.alert('Error', 'Failed to delete some files');
            }
          },
        },
      ]
    );
  };

  const renderMediaItem = ({ item }: { item: MediaFile }) => {
    const isSelected = selectedFiles.has(item.id);
    
    return (
      <TouchableOpacity
        style={[styles.mediaItem, isSelected && styles.selectedItem]}
        onPress={() => toggleFileSelection(item.id)}
      >
        <Image
          source={{ uri: item.uri }}
          style={styles.thumbnail}
          onError={(error) => {
            console.log('Image load error for:', item.filename, error.nativeEvent);
          }}
        />
        <View style={styles.fileInfo}>
          <Text style={styles.fileName} numberOfLines={1}>
            {item.filename}
          </Text>
          <Text style={styles.fileSize}>
            {formatFileSize(item.fileSize || 0)}
          </Text>
          {item.mediaType === 'video' && (
            <View style={styles.videoIcon}>
              <Ionicons name="play" size={16} color="#fff" />
            </View>
          )}
        </View>
        {isSelected && (
          <View style={styles.checkmark}>
            <Ionicons name="checkmark-circle" size={24} color="#007AFF" />
          </View>
        )}
      </TouchableOpacity>
    );
  };

  if (permissionStatus !== 'granted') {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.permissionContainer}>
          <Ionicons name="images-outline" size={64} color="#ccc" />
          <Text style={styles.permissionTitle}>Media Access Required</Text>
          <Text style={styles.permissionText}>
            This app needs access to your photo library to help you manage and clean up large media files.
          </Text>
          <TouchableOpacity style={styles.permissionButton} onPress={requestPermissionAndLoadMedia}>
            <Text style={styles.permissionButtonText}>Grant Permission</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#007AFF" />
          <Text style={styles.loadingText}>Scanning media files...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Media Cleanup</Text>
        <Text style={styles.subtitle}>
          {mediaFiles.length} files found • Sorted by size
        </Text>
      </View>

      <FlatList
        data={mediaFiles}
        keyExtractor={(item) => item.id}
        renderItem={renderMediaItem}
        numColumns={3}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
      />

      {selectedFiles.size > 0 && (
        <View style={styles.actionBar}>
          <Text style={styles.selectionText}>
            {selectedFiles.size} file(s) selected
          </Text>
          <TouchableOpacity style={styles.deleteButton} onPress={deleteSelectedFiles}>
            <Ionicons name="trash" size={20} color="#fff" />
            <Text style={styles.deleteButtonText}>Delete</Text>
          </TouchableOpacity>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    padding: 20,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
  },
  subtitle: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  listContainer: {
    padding: 15,
  },
  mediaItem: {
    width: ITEM_SIZE,
    marginRight: 15,
    marginBottom: 15,
    backgroundColor: '#fff',
    borderRadius: 8,
    overflow: 'hidden',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
  },
  selectedItem: {
    borderWidth: 2,
    borderColor: '#007AFF',
  },
  thumbnail: {
    width: '100%',
    height: ITEM_SIZE,
    backgroundColor: '#f0f0f0',
  },
  placeholderThumbnail: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  fileInfo: {
    padding: 8,
  },
  fileName: {
    fontSize: 12,
    fontWeight: '500',
    color: '#333',
  },
  fileSize: {
    fontSize: 11,
    color: '#666',
    marginTop: 2,
  },
  videoIcon: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: 'rgba(0,0,0,0.6)',
    borderRadius: 12,
    width: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkmark: {
    position: 'absolute',
    top: 8,
    left: 8,
  },
  actionBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
  },
  selectionText: {
    fontSize: 16,
    color: '#333',
  },
  deleteButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FF3B30',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
  },
  deleteButtonText: {
    color: '#fff',
    fontWeight: '600',
    marginLeft: 4,
  },
  permissionContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
  },
  permissionTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 20,
    marginBottom: 10,
  },
  permissionText: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 30,
  },
  permissionButton: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  permissionButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    fontSize: 16,
    color: '#666',
    marginTop: 16,
  },
});