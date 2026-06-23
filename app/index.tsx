import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Dimensions } from 'react-native';
import { router } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { FontAwesome5 } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

export default function OnboardingScreen() {
  const [currentStep, setCurrentStep] = useState(0);
  const [checkingAuth, setCheckingAuth] = useState(true);

  // Check if user is already authenticated
  useEffect(() => {
    checkAuthStatus();
  }, []);

  const checkAuthStatus = async () => {
    try {
      const token = await AsyncStorage.getItem('token');
      const userData = await AsyncStorage.getItem('user');
      
      if (token && userData) {
        router.replace('/home');
      }
    } catch (error) {
      console.error('Error checking auth status:', error);
    } finally {
      setCheckingAuth(false);
    }
  };

  const handleNext = () => {
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1);
    } else {
      handleGetStarted();
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSkip = () => {
    router.replace('/auth');
  };

  const handleGetStarted = () => {
    router.replace('/auth');
  };

  const onboardingSteps = [
    {
      icon: 'users',
      title: 'Welcome to ConnectKe',
      description: 'Where Kenyan developers connect, collaborate, and grow together in one vibrant community.',
      color: '#3b82f6'
    },
    {
      icon: 'code',
      title: 'Build Your Network',
      description: 'Connect with fellow developers, share knowledge, and find amazing opportunities across Kenya.',
      color: '#8b5cf6'
    },
    {
      icon: 'briefcase',
      title: 'Find Your Dream Job',
      description: 'Discover exciting job opportunities from top Kenyan tech companies and startups.',
      color: '#06b6d4'
    },
    {
      icon: 'rocket',
      title: 'Launch Your Career',
      description: 'Join projects, showcase your skills, and take your developer career to the next level.',
      color: '#10b981'
    }
  ];

  // Show loading while checking authentication
  if (checkingAuth) {
    return (
      <View style={[styles.container, styles.loadingContainer]}>
        <FontAwesome5 name="spinner" size={32} color="#3b82f6" />
        <Text style={styles.loadingText}>Checking authentication...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Header with Skip Button */}
      <View style={styles.header}>
        {currentStep > 0 ? (
          <TouchableOpacity onPress={handleBack} style={styles.backButton}>
            <FontAwesome5 name="chevron-left" size={20} color="#94a3b8" />
          </TouchableOpacity>
        ) : (
          <View style={styles.backButton} />
        )}
        
        <TouchableOpacity onPress={handleSkip} style={styles.skipButton}>
          <Text style={styles.skipText}>Skip</Text>
        </TouchableOpacity>
      </View>

      {/* Content Area */}
      <View style={styles.content}>
        {/* Animated Icon */}
        <View style={[styles.iconContainer, { backgroundColor: `${onboardingSteps[currentStep].color}20` }]}>
          <FontAwesome5 
            name={onboardingSteps[currentStep].icon} 
            size={80} 
            color={onboardingSteps[currentStep].color} 
          />
        </View>

        {/* Title and Description */}
        <View style={styles.textContainer}>
          <Text style={styles.title}>{onboardingSteps[currentStep].title}</Text>
          <Text style={styles.description}>{onboardingSteps[currentStep].description}</Text>
        </View>

        {/* Progress Dots */}
        <View style={styles.dotsContainer}>
          {onboardingSteps.map((_, index) => (
            <View
              key={index}
              style={[
                styles.dot,
                index === currentStep && styles.activeDot,
                index === currentStep && { backgroundColor: onboardingSteps[currentStep].color }
              ]}
            />
          ))}
        </View>

        {/* Next/Get Started Button */}
        <TouchableOpacity 
          style={[styles.nextButton, { backgroundColor: onboardingSteps[currentStep].color }]}
          onPress={handleNext}
        >
          <Text style={styles.nextButtonText}>
            {currentStep === 3 ? 'Get Started' : 'Next'}
          </Text>
          <FontAwesome5 
            name={currentStep === 3 ? 'rocket' : 'arrow-right'} 
            size={16} 
            color="#ffffff" 
          />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f172a',
  },
  loadingContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    color: '#ffffff',
    marginTop: 16,
    fontSize: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 20,
  },
  backButton: {
    padding: 8,
    width: 40,
  },
  skipButton: {
    padding: 8,
  },
  skipText: {
    color: '#94a3b8',
    fontSize: 16,
    fontWeight: '500',
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 40,
  },
  iconContainer: {
    width: 160,
    height: 160,
    borderRadius: 80,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 60,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 20,
    elevation: 10,
  },
  textContainer: {
    alignItems: 'center',
    marginBottom: 60,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#ffffff',
    textAlign: 'center',
    marginBottom: 20,
    lineHeight: 38,
  },
  description: {
    fontSize: 18,
    color: '#94a3b8',
    textAlign: 'center',
    lineHeight: 26,
  },
  dotsContainer: {
    flexDirection: 'row',
    marginBottom: 40,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#334155',
    marginHorizontal: 4,
  },
  activeDot: {
    width: 24,
  },
  nextButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    paddingHorizontal: 40,
    paddingVertical: 18,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
    minWidth: 200,
  },
  nextButtonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '600',
  },
});