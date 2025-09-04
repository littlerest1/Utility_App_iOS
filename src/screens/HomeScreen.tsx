import React from 'react';
import { View, Text, StyleSheet, ScrollView, SafeAreaView } from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../types/navigation';
import Button from '../components/common/Button';

type HomeScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Home'>;

interface Props {
  navigation: HomeScreenNavigationProp;
}

const HomeScreen: React.FC<Props> = ({ navigation }) => {
  const utilities = [
    {
      title: 'Media Cleanup',
      description: 'Scan and clean up large media files',
      icon: '🗂️',
      onPress: () => navigation.navigate('MediaCleanup'),
    },
    {
      title: 'Unit Converter',
      description: 'Convert between different units',
      icon: '📏',
      onPress: () => navigation.navigate('UnitConverter'),
    },
    {
      title: 'Notes',
      description: 'Simple note-taking',
      icon: '📝',
      onPress: () => navigation.navigate('Notes'),
    },
    {
      title: 'Timer',
      description: 'Stopwatch and countdown timer',
      icon: '⏱️',
      onPress: () => navigation.navigate('Timer'),
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={styles.welcomeText}>Welcome to Utility App</Text>
          <Text style={styles.subtitleText}>Choose a utility to get started</Text>
        </View>
        
        <View style={styles.utilitiesContainer}>
          {utilities.map((utility, index) => (
            <View key={index} style={styles.utilityCard}>
              <View style={styles.iconContainer}>
                <Text style={styles.icon}>{utility.icon}</Text>
              </View>
              <View style={styles.content}>
                <Text style={styles.title}>{utility.title}</Text>
                <Text style={styles.description}>{utility.description}</Text>
              </View>
              <Button
                title="Open"
                onPress={utility.onPress}
                size="small"
                variant="primary"
                style={styles.button}
              />
            </View>
          ))}
        </View>
        
        <View style={styles.footer}>
          <Button
            title="Settings"
            onPress={() => navigation.navigate('Settings')}
            variant="outline"
            size="medium"
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F2F2F7',
  },
  scrollContent: {
    flexGrow: 1,
    padding: 16,
  },
  header: {
    marginBottom: 32,
    alignItems: 'center',
  },
  welcomeText: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitleText: {
    fontSize: 16,
    color: '#8E8E93',
    textAlign: 'center',
  },
  utilitiesContainer: {
    flex: 1,
  },
  utilityCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#F2F2F7',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  icon: {
    fontSize: 24,
  },
  content: {
    flex: 1,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000',
    marginBottom: 4,
  },
  description: {
    fontSize: 14,
    color: '#8E8E93',
    lineHeight: 20,
  },
  button: {
    minWidth: 60,
  },
  footer: {
    marginTop: 24,
    alignItems: 'center',
  },
});

export default HomeScreen;