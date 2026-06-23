import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, TextInput, Alert, Image } from 'react-native';
import { router } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { FontAwesome5 } from '@expo/vector-icons';

export default function ProfileScreen() {
  const [user, setUser] = useState<any>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editedUser, setEditedUser] = useState({
    name: '',
    email: '',
    bio: 'Full Stack Developer passionate about building amazing applications.',
    skills: 'React Native, Node.js, PostgreSQL, TypeScript',
    location: 'Nairobi, Kenya'
  });

  useEffect(() => {
    loadUser();
  }, []);

  const loadUser = async () => {
    try {
      const userData = await AsyncStorage.getItem('user');
      if (userData) {
        const userObj = JSON.parse(userData);
        setUser(userObj);
        setEditedUser({
          name: userObj.name,
          email: userObj.email,
          bio: 'Full Stack Developer passionate about building amazing applications.',
          skills: 'React Native, Node.js, PostgreSQL, TypeScript',
          location: 'Nairobi, Kenya'
        });
      }
    } catch (error) {
      console.error('Error loading user:', error);
    }
  };

  const handleSave = async () => {
    try {
      const updatedUser = { ...user, ...editedUser };
      await AsyncStorage.setItem('user', JSON.stringify(updatedUser));
      setUser(updatedUser);
      setIsEditing(false);
      Alert.alert('Success', 'Profile updated successfully!');
    } catch (error) {
      Alert.alert('Error', 'Failed to update profile');
    }
  };

  const handleLogout = async () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Logout', 
          style: 'destructive',
          onPress: async () => {
            try {
              await AsyncStorage.multiRemove(['token', 'user']);
              router.replace('/');
            } catch (error) {
              console.error('Error during logout:', error);
              router.replace('/');
            }
          }
        }
      ]
    );
  };

  // Function to get initials from name
  const getInitials = (name: string) => {
    if (!name) return 'U';
    const names = name.split(' ');
    if (names.length === 1) return names[0].charAt(0).toUpperCase();
    return (names[0].charAt(0) + names[names.length - 1].charAt(0)).toUpperCase();
  };

  if (!user) {
    return (
      <View style={[styles.container, styles.loadingContainer]}>
        <FontAwesome5 name="spinner" size={32} color="#3b82f6" />
        <Text style={styles.loadingText}>Loading profile...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <FontAwesome5 name="chevron-left" size={20} color="#3b82f6" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Profile</Text>
        <TouchableOpacity 
          onPress={isEditing ? handleSave : () => setIsEditing(true)} 
          style={styles.editButton}
        >
          <Text style={styles.editButtonText}>
            {isEditing ? 'Save' : 'Edit'}
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Profile Banner Section */}
        <View style={styles.bannerSection}>
          {/* Banner Image */}
          <View style={styles.bannerContainer}>
            <View style={styles.banner}>
              <View style={styles.bannerGradient} />
            </View>
            
            {/* Profile Avatar positioned on top of banner - FIXED POSITIONING */}
            <View style={styles.avatarOverlay}>
              <View style={styles.avatarContainer}>
                <View style={styles.avatarLarge}>
                  <Text style={styles.avatarLargeText}>
                    {getInitials(user?.name)}
                  </Text>
                </View>
                <TouchableOpacity style={styles.cameraButton}>
                  <FontAwesome5 name="camera" size={14} color="#ffffff" />
                </TouchableOpacity>
              </View>
            </View>
          </View>

          {/* User Info - This container should be BELOW the avatar */}
          <View style={styles.userInfoSection}>
            <Text style={styles.userName}>{user?.name}</Text>
            <Text style={styles.userTitle}>Full Stack Developer at ConnectKe</Text>
            
            <View style={styles.locationContainer}>
              <FontAwesome5 name="map-marker-alt" size={14} color="#94a3b8" />
              <Text style={styles.userLocation}>{editedUser.location}</Text>
            </View>

            {/* Connection Stats */}
            <View style={styles.connectionStats}>
              <View style={styles.connectionStat}>
                <Text style={styles.connectionNumber}>47</Text>
                <Text style={styles.connectionLabel}>Connections</Text>
              </View>
              <View style={styles.connectionStat}>
                <Text style={styles.connectionNumber}>12</Text>
                <Text style={styles.connectionLabel}>Projects</Text>
              </View>
              <View style={styles.connectionStat}>
                <Text style={styles.connectionNumber}>89</Text>
                <Text style={styles.connectionLabel}>Contributions</Text>
              </View>
            </View>

            {/* Action Buttons */}
            <View style={styles.profileActions}>
              <TouchableOpacity style={styles.connectButton}>
                <FontAwesome5 name="user-plus" size={16} color="#ffffff" />
                <Text style={styles.connectButtonText}>Connect</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.messageButton}>
                <FontAwesome5 name="envelope" size={16} color="#3b82f6" />
                <Text style={styles.messageButtonText}>Message</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Rest of your content remains the same */}
        {/* Bio Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <FontAwesome5 name="user" size={16} color="#3b82f6" />
            <Text style={styles.sectionTitle}>About Me</Text>
          </View>
          {isEditing ? (
            <TextInput
              style={[styles.input, styles.bioInput]}
              value={editedUser.bio}
              onChangeText={(text) => setEditedUser({...editedUser, bio: text})}
              multiline
              numberOfLines={4}
              placeholderTextColor="#94a3b8"
            />
          ) : (
            <Text style={styles.bioText}>{editedUser.bio}</Text>
          )}
        </View>

        {/* Skills Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <FontAwesome5 name="code" size={16} color="#3b82f6" />
            <Text style={styles.sectionTitle}>Skills & Technologies</Text>
          </View>
          {isEditing ? (
            <TextInput
              style={styles.input}
              value={editedUser.skills}
              onChangeText={(text) => setEditedUser({...editedUser, skills: text})}
              placeholderTextColor="#94a3b8"
            />
          ) : (
            <View style={styles.skillsContainer}>
              {editedUser.skills.split(', ').map((skill, index) => (
                <View key={index} style={styles.skillTag}>
                  <FontAwesome5 name="check" size={12} color="#ffffff" />
                  <Text style={styles.skillText}>{skill}</Text>
                </View>
              ))}
            </View>
          )}
        </View>

        {/* Contact Info */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <FontAwesome5 name="envelope" size={16} color="#3b82f6" />
            <Text style={styles.sectionTitle}>Contact Information</Text>
          </View>
          <View style={styles.contactItem}>
            <View style={styles.contactIcon}>
              <FontAwesome5 name="envelope" size={14} color="#94a3b8" />
            </View>
            <View style={styles.contactInfo}>
              <Text style={styles.contactLabel}>Email</Text>
              <Text style={styles.contactValue}>{user?.email}</Text>
            </View>
          </View>
          <View style={styles.contactItem}>
            <View style={styles.contactIcon}>
              <FontAwesome5 name="map-marker-alt" size={14} color="#94a3b8" />
            </View>
            <View style={styles.contactInfo}>
              <Text style={styles.contactLabel}>Location</Text>
              {isEditing ? (
                <TextInput
                  style={[styles.input, styles.contactInput]}
                  value={editedUser.location}
                  onChangeText={(text) => setEditedUser({...editedUser, location: text})}
                  placeholderTextColor="#94a3b8"
                />
              ) : (
                <Text style={styles.contactValue}>{editedUser.location}</Text>
              )}
            </View>
          </View>
        </View>

        {/* Recent Projects */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <FontAwesome5 name="briefcase" size={16} color="#3b82f6" />
            <Text style={styles.sectionTitle}>Recent Projects</Text>
          </View>
          <View style={styles.projectCard}>
            <View style={styles.projectHeader}>
              <View style={styles.projectIcon}>
                <FontAwesome5 name="shopping-cart" size={16} color="#3b82f6" />
              </View>
              <View style={styles.projectInfo}>
                <Text style={styles.projectTitle}>E-commerce Mobile App</Text>
                <Text style={styles.projectCompany}>ConnectKe • Full-time</Text>
              </View>
            </View>
            <Text style={styles.projectDesc}>Built with React Native and Node.js, featuring real-time inventory management and payment integration.</Text>
            <View style={styles.projectTech}>
              <View style={styles.techTag}><Text style={styles.techText}>React Native</Text></View>
              <View style={styles.techTag}><Text style={styles.techText}>Node.js</Text></View>
              <View style={styles.techTag}><Text style={styles.techText}>PostgreSQL</Text></View>
            </View>
            <View style={styles.projectFooter}>
              <FontAwesome5 name="calendar" size={12} color="#94a3b8" />
              <Text style={styles.projectDate}>Completed 2 weeks ago</Text>
            </View>
          </View>
          
          <View style={styles.projectCard}>
            <View style={styles.projectHeader}>
              <View style={styles.projectIcon}>
                <FontAwesome5 name="tasks" size={16} color="#3b82f6" />
              </View>
              <View style={styles.projectInfo}>
                <Text style={styles.projectTitle}>Task Management System</Text>
                <Text style={styles.projectCompany}>Freelance Project</Text>
              </View>
            </View>
            <Text style={styles.projectDesc}>Full-stack application with real-time updates, team collaboration features, and advanced reporting.</Text>
            <View style={styles.projectTech}>
              <View style={styles.techTag}><Text style={styles.techText}>TypeScript</Text></View>
              <View style={styles.techTag}><Text style={styles.techText}>Express.js</Text></View>
              <View style={styles.techTag}><Text style={styles.techText}>MongoDB</Text></View>
            </View>
            <View style={styles.projectFooter}>
              <FontAwesome5 name="calendar" size={12} color="#94a3b8" />
              <Text style={styles.projectDate}>Completed 1 month ago</Text>
            </View>
          </View>
        </View>

        {/* Additional Action Buttons */}
        <View style={styles.actionButtons}>
          <TouchableOpacity style={styles.primaryButton}>
            <FontAwesome5 name="share-alt" size={16} color="#ffffff" />
            <Text style={styles.primaryButtonText}>Share Profile</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.secondaryButton}>
            <FontAwesome5 name="file-download" size={16} color="#3b82f6" />
            <Text style={styles.secondaryButtonText}>Export Resume</Text>
          </TouchableOpacity>
        </View>

        {/* Logout Button */}
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <FontAwesome5 name="sign-out-alt" size={16} color="#ef4444" />
          <Text style={styles.logoutButtonText}>Logout</Text>
        </TouchableOpacity>
      </ScrollView>

      {/* Bottom Navigation */}
      <View style={styles.bottomNav}>
        <TouchableOpacity 
          style={styles.navItem}
          onPress={() => router.push('/home')}
        >
          <FontAwesome5 name="home" size={20} color="#94a3b8" />
          <Text style={styles.navText}>Home</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={styles.navItem}
          onPress={() => router.push('/network')}
        >
          <FontAwesome5 name="users" size={20} color="#94a3b8" />
          <Text style={styles.navText}>Network</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={styles.navItem}
          onPress={() => router.push('/jobs')}
        >
          <FontAwesome5 name="briefcase" size={20} color="#94a3b8" />
          <Text style={styles.navText}>Jobs</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={styles.navItem}
          onPress={() => router.push('/messages')}
        >
          <FontAwesome5 name="envelope" size={20} color="#94a3b8" />
          <Text style={styles.navText}>Messages</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={styles.navItem}
          onPress={() => router.push('/profile')}
        >
          <FontAwesome5 name="user" size={20} color="#3b82f6" />
          <Text style={styles.navTextActive}>Profile</Text>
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
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 20,
    backgroundColor: '#1e293b',
    borderBottomWidth: 1,
    borderBottomColor: '#334155',
  },
  backButton: {
    padding: 8,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#ffffff',
  },
  editButton: {
    padding: 8,
  },
  editButtonText: {
    fontSize: 16,
    color: '#3b82f6',
    fontWeight: '600',
  },
  content: {
    flex: 1,
    paddingBottom: 80,
  },
  // Banner Section Styles - FIXED FOR OVERLAP
  bannerSection: {
    marginBottom: 0,
  },
  bannerContainer: {
    position: 'relative',
  },
  banner: {
    height: 140,
    backgroundColor: '#1e40af',
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    overflow: 'hidden',
  },
  bannerGradient: {
    flex: 1,
    backgroundColor: 'rgba(59, 130, 246, 0.8)',
  },
  // CRITICAL FIX: This makes the avatar appear ON TOP of the user info container
  avatarOverlay: {
    position: 'absolute',
    bottom: -50, // Increased this to show more of the avatar
    left: 20,
    zIndex: 10, // This ensures it appears above other elements
  },
  avatarContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
  },
  avatarLarge: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#3b82f6',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 4,
    borderColor: '#0f172a',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  avatarLargeText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  cameraButton: {
    position: 'absolute',
    bottom: 5,
    right: 5,
    backgroundColor: '#3b82f6',
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#0f172a',
  },
  // User Info Section - This should be BELOW the avatar
  userInfoSection: {
    paddingTop: 70, // Increased padding to account for the avatar overlap
    paddingHorizontal: 20,
    paddingBottom: 20,
    backgroundColor: '#1e293b',
    marginTop: -20,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    zIndex: 1, // Lower z-index than avatar
  },
  userName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 4,
  },
  userTitle: {
    fontSize: 16,
    color: '#94a3b8',
    marginBottom: 8,
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  userLocation: {
    fontSize: 14,
    color: '#94a3b8',
    marginLeft: 6,
  },
  connectionStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: '#0f172a',
    padding: 16,
    borderRadius: 12,
    marginBottom: 20,
  },
  connectionStat: {
    alignItems: 'center',
  },
  connectionNumber: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 4,
  },
  connectionLabel: {
    fontSize: 12,
    color: '#94a3b8',
  },
  profileActions: {
    flexDirection: 'row',
    gap: 12,
  },
  connectButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: '#3b82f6',
    padding: 12,
    borderRadius: 8,
  },
  connectButtonText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '600',
  },
  messageButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: '#3b82f6',
    padding: 12,
    borderRadius: 8,
  },
  messageButtonText: {
    color: '#3b82f6',
    fontSize: 14,
    fontWeight: '600',
  },
  // Rest of your styles remain the same...
  section: {
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#334155',
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#ffffff',
    marginLeft: 12,
  },
  input: {
    backgroundColor: '#1e293b',
    borderWidth: 1,
    borderColor: '#334155',
    padding: 16,
    borderRadius: 12,
    fontSize: 16,
    color: '#ffffff',
  },
  bioInput: {
    height: 100,
    textAlignVertical: 'top',
  },
  bioText: {
    fontSize: 16,
    lineHeight: 24,
    color: '#e2e8f0',
  },
  skillsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  skillTag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#1e40af',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
  },
  skillText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '500',
  },
  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  contactIcon: {
    width: 32,
    alignItems: 'center',
  },
  contactInfo: {
    flex: 1,
    marginLeft: 12,
  },
  contactLabel: {
    fontSize: 14,
    color: '#94a3b8',
    marginBottom: 4,
  },
  contactValue: {
    fontSize: 16,
    color: '#ffffff',
  },
  contactInput: {
    marginTop: 4,
    padding: 12,
  },
  projectCard: {
    backgroundColor: '#1e293b',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#334155',
  },
  projectHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  projectIcon: {
    width: 40,
    height: 40,
    borderRadius: 8,
    backgroundColor: 'rgba(59, 130, 246, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  projectInfo: {
    flex: 1,
  },
  projectTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#ffffff',
    marginBottom: 2,
  },
  projectCompany: {
    fontSize: 14,
    color: '#94a3b8',
  },
  projectDesc: {
    fontSize: 14,
    color: '#e2e8f0',
    lineHeight: 20,
    marginBottom: 12,
  },
  projectTech: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 12,
  },
  techTag: {
    backgroundColor: 'rgba(59, 130, 246, 0.1)',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 6,
  },
  techText: {
    color: '#3b82f6',
    fontSize: 12,
    fontWeight: '500',
  },
  projectFooter: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  projectDate: {
    fontSize: 12,
    color: '#94a3b8',
    marginLeft: 6,
  },
  actionButtons: {
    flexDirection: 'row',
    gap: 12,
    padding: 20,
  },
  primaryButton: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: '#3b82f6',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  primaryButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  secondaryButton: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: '#3b82f6',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  secondaryButtonText: {
    color: '#3b82f6',
    fontSize: 16,
    fontWeight: '600',
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    marginBottom: 30,
    gap: 8,
  },
  logoutButtonText: {
    color: '#ef4444',
    fontSize: 16,
    fontWeight: '600',
  },
  bottomNav: {
    flexDirection: 'row',
    backgroundColor: '#1e293b',
    borderTopWidth: 1,
    borderTopColor: '#334155',
    paddingHorizontal: 10,
    paddingVertical: 10,
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
  },
  navItem: {
    flex: 1,
    alignItems: 'center',
    padding: 8,
  },
  navText: {
    fontSize: 12,
    color: '#94a3b8',
    marginTop: 4,
  },
  navTextActive: {
    fontSize: 12,
    color: '#3b82f6',
    marginTop: 4,
    fontWeight: '600',
  },
});