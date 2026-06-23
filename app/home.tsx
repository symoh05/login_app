import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, FlatList, TextInput } from 'react-native';
import { router } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { FontAwesome5 } from '@expo/vector-icons';
import CustomAlert from '../components/CustomAlert';

export default function HomeScreen() {
  const [user, setUser] = useState<any>(null);
  const [activeTab, setActiveTab] = useState('feed');
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [alert, setAlert] = useState({
    visible: false,
    title: '',
    message: '',
    type: 'info' as 'success' | 'error' | 'warning' | 'info'
  });

  // Sample data - replace with actual API data
  const [feedPosts, setFeedPosts] = useState([
    {
      id: 1,
      user: {
        name: 'Sarah Kimani',
        title: 'Senior React Developer',
        avatar: 'SK',
        company: 'Safaricom PLC'
      },
      content: 'Just launched our new mobile banking app built with React Native! Super proud of the team for delivering this project ahead of schedule.',
      timestamp: '2 hours ago',
      likes: 24,
      comments: 8,
      shares: 3,
      liked: false
    },
    {
      id: 2,
      user: {
        name: 'David Omondi',
        title: 'Backend Engineer',
        avatar: 'DO',
        company: 'Andela Kenya'
      },
      content: 'Looking for a Django developer with PostgreSQL experience for a 6-month contract. Must have experience with microservices architecture.',
      timestamp: '4 hours ago',
      likes: 12,
      comments: 15,
      shares: 2,
      liked: true
    },
    {
      id: 3,
      user: {
        name: 'Grace Mwende',
        title: 'UI/UX Designer',
        avatar: 'GM',
        company: 'Fintech Startup'
      },
      content: 'Sharing some insights from our latest user research on mobile payment apps in Kenya. Key finding: Security concerns are still the biggest barrier to adoption.',
      timestamp: '6 hours ago',
      likes: 31,
      comments: 7,
      shares: 5,
      liked: false
    }
  ]);

  const [connections, setConnections] = useState([
    {
      id: 1,
      name: 'Mike Kamau',
      title: 'Full Stack Developer',
      avatar: 'MK',
      mutual: 5
    },
    {
      id: 2,
      name: 'Lisa Akinyi',
      title: 'Mobile App Developer',
      avatar: 'LA',
      mutual: 3
    },
    {
      id: 3,
      name: 'James Mutisya',
      title: 'DevOps Engineer',
      avatar: 'JM',
      mutual: 8
    }
  ]);

  const [jobListings, setJobListings] = useState([
    {
      id: 1,
      title: 'Senior React Native Developer',
      company: 'Safaricom PLC',
      location: 'Nairobi, Kenya',
      type: 'Full-time',
      salary: 'KSh 250,000 - 350,000',
      posted: '1 day ago',
      logo: 'SP'
    },
    {
      id: 2,
      title: 'Backend Node.js Engineer',
      company: 'Andela Kenya',
      location: 'Remote',
      type: 'Contract',
      salary: 'KSh 180,000 - 250,000',
      posted: '2 days ago',
      logo: 'AK'
    },
    {
      id: 3,
      title: 'UI/UX Designer',
      company: 'Fintech Startup',
      location: 'Nairobi, Kenya',
      type: 'Full-time',
      salary: 'KSh 150,000 - 220,000',
      posted: '3 days ago',
      logo: 'FS'
    }
  ]);

  // Filtered data based on search query
  const filteredPosts = feedPosts.filter(post => 
    post.user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    post.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
    post.user.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    post.user.company.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredConnections = connections.filter(connection =>
    connection.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    connection.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredJobs = jobListings.filter(job =>
    job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    job.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
    job.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
    job.type.toLowerCase().includes(searchQuery.toLowerCase())
  );

  useEffect(() => {
    loadUser();
  }, []);

  const loadUser = async () => {
    try {
      const userData = await AsyncStorage.getItem('user');
      if (userData) {
        setUser(JSON.parse(userData));
      }
    } catch (error) {
      console.error('Error loading user:', error);
    }
  };

  const showAlert = (title: string, message: string, type: 'success' | 'error' | 'warning' | 'info' = 'info') => {
    setAlert({ visible: true, title, message, type });
  };

  const hideAlert = () => {
    setAlert({ ...alert, visible: false });
  };

  const handleLike = (postId: number) => {
    setFeedPosts(posts => 
      posts.map(post => 
        post.id === postId 
          ? { ...post, liked: !post.liked, likes: post.liked ? post.likes - 1 : post.likes + 1 }
          : post
      )
    );
  };

  const handleConnect = (connectionId: number) => {
    setConnections(connections => 
      connections.filter(conn => conn.id !== connectionId)
    );
    showAlert('Connection Sent', 'Your connection request has been sent successfully!', 'success');
  };

  const handleSearch = () => {
    if (searchQuery.trim()) {
      setIsSearching(true);
    }
  };

  const handleClearSearch = () => {
    setSearchQuery('');
    setIsSearching(false);
  };

  const handleNotificationPress = () => {
    router.push('/notifications');
  };

  const renderPost = ({ item }: { item: any }) => (
    <View style={styles.postCard}>
      <View style={styles.postHeader}>
        <View style={styles.userAvatar}>
          <Text style={styles.avatarText}>{item.user.avatar}</Text>
        </View>
        <View style={styles.userInfo}>
          <Text style={styles.userName}>{item.user.name}</Text>
          <Text style={styles.userTitle}>{item.user.title} • {item.user.company}</Text>
          <Text style={styles.postTime}>{item.timestamp}</Text>
        </View>
        <TouchableOpacity style={styles.moreButton}>
          <FontAwesome5 name="ellipsis-h" size={16} color="#94a3b8" />
        </TouchableOpacity>
      </View>
      
      <Text style={styles.postContent}>{item.content}</Text>
      
      <View style={styles.postStats}>
        <Text style={styles.statText}>{item.likes} likes • {item.comments} comments • {item.shares} shares</Text>
      </View>
      
      <View style={styles.postActions}>
        <TouchableOpacity 
          style={styles.postAction} 
          onPress={() => handleLike(item.id)}
        >
          <FontAwesome5 
            name="thumbs-up" 
            size={16} 
            color={item.liked ? '#3b82f6' : '#94a3b8'} 
          />
          <Text style={[styles.actionText, item.liked && styles.actionTextActive]}>
            Like
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.postAction}>
          <FontAwesome5 name="comment" size={16} color="#94a3b8" />
          <Text style={styles.actionText}>Comment</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.postAction}>
          <FontAwesome5 name="share" size={16} color="#94a3b8" />
          <Text style={styles.actionText}>Share</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  const renderConnection = ({ item }: { item: any }) => (
    <View style={styles.connectionCard}>
      <View style={styles.connectionHeader}>
        <View style={styles.userAvatar}>
          <Text style={styles.avatarText}>{item.avatar}</Text>
        </View>
        <View style={styles.connectionInfo}>
          <Text style={styles.connectionName}>{item.name}</Text>
          <Text style={styles.connectionTitle}>{item.title}</Text>
          <Text style={styles.mutualText}>{item.mutual} mutual connections</Text>
        </View>
      </View>
      <TouchableOpacity 
        style={styles.connectButton}
        onPress={() => handleConnect(item.id)}
      >
        <FontAwesome5 name="user-plus" size={14} color="#3b82f6" />
        <Text style={styles.connectButtonText}>Connect</Text>
      </TouchableOpacity>
    </View>
  );

  const renderJob = ({ item }: { item: any }) => (
    <TouchableOpacity style={styles.jobCard}>
      <View style={styles.jobHeader}>
        <View style={styles.companyLogo}>
          <Text style={styles.logoText}>{item.logo}</Text>
        </View>
        <View style={styles.jobInfo}>
          <Text style={styles.jobTitle}>{item.title}</Text>
          <Text style={styles.companyName}>{item.company}</Text>
          <Text style={styles.jobLocation}>
            <FontAwesome5 name="map-marker-alt" size={12} color="#94a3b8" /> {item.location}
          </Text>
        </View>
      </View>
      <View style={styles.jobMeta}>
        <Text style={styles.jobType}>{item.type}</Text>
        <Text style={styles.jobSalary}>{item.salary}</Text>
      </View>
      <Text style={styles.postedTime}>{item.posted}</Text>
    </TouchableOpacity>
  );

  const renderSearchResults = () => {
    if (!searchQuery.trim()) return null;

    const hasResults = filteredPosts.length > 0 || filteredConnections.length > 0 || filteredJobs.length > 0;

    return (
      <View style={styles.searchResults}>
        <View style={styles.searchHeader}>
          <Text style={styles.searchResultsTitle}>
            Search Results for "{searchQuery}"
          </Text>
          <TouchableOpacity onPress={handleClearSearch}>
            <FontAwesome5 name="times" size={16} color="#94a3b8" />
          </TouchableOpacity>
        </View>

        {!hasResults ? (
          <View style={styles.noResults}>
            <FontAwesome5 name="search" size={40} color="#64748b" />
            <Text style={styles.noResultsText}>No results found</Text>
            <Text style={styles.noResultsSubtext}>Try different keywords</Text>
          </View>
        ) : (
          <>
            {filteredPosts.length > 0 && (
              <View style={styles.searchSection}>
                <Text style={styles.searchSectionTitle}>Posts ({filteredPosts.length})</Text>
                <FlatList
                  data={filteredPosts}
                  renderItem={renderPost}
                  keyExtractor={item => item.id.toString()}
                  scrollEnabled={false}
                  showsVerticalScrollIndicator={false}
                />
              </View>
            )}

            {filteredConnections.length > 0 && (
              <View style={styles.searchSection}>
                <Text style={styles.searchSectionTitle}>People ({filteredConnections.length})</Text>
                <FlatList
                  data={filteredConnections}
                  renderItem={renderConnection}
                  keyExtractor={item => item.id.toString()}
                  scrollEnabled={false}
                  showsVerticalScrollIndicator={false}
                />
              </View>
            )}

            {filteredJobs.length > 0 && (
              <View style={styles.searchSection}>
                <Text style={styles.searchSectionTitle}>Jobs ({filteredJobs.length})</Text>
                <FlatList
                  data={filteredJobs}
                  renderItem={renderJob}
                  keyExtractor={item => item.id.toString()}
                  scrollEnabled={false}
                  showsVerticalScrollIndicator={false}
                />
              </View>
            )}
          </>
        )}
      </View>
    );
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Text style={styles.headerTitle}>ConnectKe</Text>
        </View>
        <View style={styles.headerRight}>
          <TouchableOpacity 
            style={styles.iconButton}
            onPress={() => setIsSearching(!isSearching)}
          >
            <FontAwesome5 name="search" size={20} color="#ffffff" />
          </TouchableOpacity>
          <TouchableOpacity 
            style={styles.iconButton}
            onPress={handleNotificationPress}
          >
            <FontAwesome5 name="bell" size={20} color="#ffffff" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Search Bar */}
      {isSearching && (
        <View style={styles.searchContainer}>
          <View style={styles.searchInputContainer}>
            <FontAwesome5 name="search" size={16} color="#94a3b8" style={styles.searchIcon} />
            <TextInput
              style={styles.searchInput}
              placeholder="Search posts, people, jobs..."
              placeholderTextColor="#94a3b8"
              value={searchQuery}
              onChangeText={setSearchQuery}
              onSubmitEditing={handleSearch}
              autoFocus={true}
            />
            {searchQuery.length > 0 && (
              <TouchableOpacity onPress={handleClearSearch}>
                <FontAwesome5 name="times" size={16} color="#94a3b8" />
              </TouchableOpacity>
            )}
          </View>
        </View>
      )}

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Show search results or normal content */}
        {searchQuery.trim() ? (
          renderSearchResults()
        ) : (
          <>
            {/* Welcome Section */}
            <View style={styles.welcomeSection}>
              <Text style={styles.welcomeText}>Welcome back, {user?.name || 'Developer'}!</Text>
              <Text style={styles.welcomeSubtext}>Here's what's happening in your network today</Text>
            </View>

            {/* Quick Stats */}
            <View style={styles.statsGrid}>
              <View style={styles.statCard}>
                <View style={[styles.statIcon, { backgroundColor: 'rgba(59, 130, 246, 0.1)' }]}>
                  <FontAwesome5 name="users" size={20} color="#3b82f6" />
                </View>
                <View style={styles.statInfo}>
                  <Text style={styles.statNumber}>147</Text>
                  <Text style={styles.statLabel}>Connections</Text>
                </View>
              </View>
              
              <View style={styles.statCard}>
                <View style={[styles.statIcon, { backgroundColor: 'rgba(34, 197, 94, 0.1)' }]}>
                  <FontAwesome5 name="eye" size={20} color="#22c55e" />
                </View>
                <View style={styles.statInfo}>
                  <Text style={styles.statNumber}>89</Text>
                  <Text style={styles.statLabel}>Profile Views</Text>
                </View>
              </View>
            </View>

            {/* Tab Navigation */}
            <View style={styles.tabContainer}>
              <TouchableOpacity 
                style={[styles.tab, activeTab === 'feed' && styles.activeTab]}
                onPress={() => setActiveTab('feed')}
              >
                <FontAwesome5 name="newspaper" size={16} color={activeTab === 'feed' ? '#3b82f6' : '#94a3b8'} />
                <Text style={[styles.tabText, activeTab === 'feed' && styles.activeTabText]}>
                  Feed
                </Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={[styles.tab, activeTab === 'network' && styles.activeTab]}
                onPress={() => setActiveTab('network')}
              >
                <FontAwesome5 name="user-friends" size={16} color={activeTab === 'network' ? '#3b82f6' : '#94a3b8'} />
                <Text style={[styles.tabText, activeTab === 'network' && styles.activeTabText]}>
                  Network
                </Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={[styles.tab, activeTab === 'jobs' && styles.activeTab]}
                onPress={() => setActiveTab('jobs')}
              >
                <FontAwesome5 name="briefcase" size={16} color={activeTab === 'jobs' ? '#3b82f6' : '#94a3b8'} />
                <Text style={[styles.tabText, activeTab === 'jobs' && styles.activeTabText]}>
                  Jobs
                </Text>
              </TouchableOpacity>
            </View>

            {/* Content based on active tab */}
            {activeTab === 'feed' && (
              <View style={styles.tabContent}>
                <FlatList
                  data={feedPosts}
                  renderItem={renderPost}
                  keyExtractor={item => item.id.toString()}
                  scrollEnabled={false}
                  showsVerticalScrollIndicator={false}
                />
              </View>
            )}

            {activeTab === 'network' && (
              <View style={styles.tabContent}>
                <Text style={styles.sectionTitle}>People You May Know</Text>
                <FlatList
                  data={connections}
                  renderItem={renderConnection}
                  keyExtractor={item => item.id.toString()}
                  scrollEnabled={false}
                  showsVerticalScrollIndicator={false}
                />
              </View>
            )}

            {activeTab === 'jobs' && (
              <View style={styles.tabContent}>
                <Text style={styles.sectionTitle}>Recommended Jobs</Text>
                <FlatList
                  data={jobListings}
                  renderItem={renderJob}
                  keyExtractor={item => item.id.toString()}
                  scrollEnabled={false}
                  showsVerticalScrollIndicator={false}
                />
              </View>
            )}
          </>
        )}
      </ScrollView>

      {/* Bottom Navigation */}
      <View style={styles.bottomNav}>
        <TouchableOpacity 
          style={styles.navItem}
          onPress={() => router.push('/home')}
        >
          <FontAwesome5 name="home" size={20} color="#3b82f6" />
          <Text style={styles.navTextActive}>Home</Text>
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
          <FontAwesome5 name="user" size={20} color="#94a3b8" />
          <Text style={styles.navText}>Profile</Text>
        </TouchableOpacity>
      </View>

      {/* Custom Alert */}
      <CustomAlert
        visible={alert.visible}
        title={alert.title}
        message={alert.message}
        type={alert.type}
        onConfirm={hideAlert}
        confirmText="Continue"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f172a',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 20,
    backgroundColor: '#1e293b',
    borderBottomWidth: 1,
    borderBottomColor: '#334155',
  },
  headerLeft: {
    flex: 1,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  headerRight: {
    flexDirection: 'row',
    gap: 15,
  },
  iconButton: {
    padding: 8,
  },
  searchContainer: {
    padding: 20,
    backgroundColor: '#1e293b',
    borderBottomWidth: 1,
    borderBottomColor: '#334155',
  },
  searchInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#334155',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  searchIcon: {
    marginRight: 12,
  },
  searchInput: {
    flex: 1,
    color: '#ffffff',
    fontSize: 16,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
    paddingBottom: 80, // Space for bottom nav
  },
  searchResults: {
    marginTop: 10,
  },
  searchHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  searchResultsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  searchSection: {
    marginBottom: 25,
  },
  searchSectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#94a3b8',
    marginBottom: 15,
  },
  noResults: {
    alignItems: 'center',
    paddingVertical: 50,
  },
  noResultsText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ffffff',
    marginTop: 16,
    marginBottom: 8,
  },
  noResultsSubtext: {
    fontSize: 14,
    color: '#94a3b8',
    textAlign: 'center',
  },
  welcomeSection: {
    paddingVertical: 25,
    borderBottomWidth: 1,
    borderBottomColor: '#334155',
  },
  welcomeText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 5,
  },
  welcomeSubtext: {
    fontSize: 16,
    color: '#94a3b8',
  },
  statsGrid: {
    flexDirection: 'row',
    gap: 15,
    marginVertical: 20,
  },
  statCard: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1e293b',
    padding: 20,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#334155',
  },
  statIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 15,
  },
  statInfo: {
    flex: 1,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 14,
    color: '#94a3b8',
  },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: '#1e293b',
    borderRadius: 12,
    padding: 5,
    marginVertical: 20,
    borderWidth: 1,
    borderColor: '#334155',
  },
  tab: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 12,
    borderRadius: 8,
    gap: 8,
  },
  activeTab: {
    backgroundColor: '#334155',
  },
  tabText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#94a3b8',
  },
  activeTabText: {
    color: '#3b82f6',
  },
  tabContent: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 15,
  },
  postCard: {
    backgroundColor: '#1e293b',
    borderRadius: 12,
    padding: 20,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#334155',
  },
  postHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  userAvatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#3b82f6',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  avatarText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  userInfo: {
    flex: 1,
  },
  userName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 2,
  },
  userTitle: {
    fontSize: 14,
    color: '#94a3b8',
    marginBottom: 2,
  },
  postTime: {
    fontSize: 12,
    color: '#64748b',
  },
  moreButton: {
    padding: 5,
  },
  postContent: {
    fontSize: 16,
    color: '#e2e8f0',
    lineHeight: 22,
    marginBottom: 15,
  },
  postStats: {
    borderTopWidth: 1,
    borderTopColor: '#334155',
    borderBottomWidth: 1,
    borderBottomColor: '#334155',
    paddingVertical: 12,
    marginBottom: 12,
  },
  statText: {
    fontSize: 14,
    color: '#94a3b8',
  },
  postActions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  postAction: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    padding: 8,
  },
  actionText: {
    fontSize: 14,
    color: '#94a3b8',
    fontWeight: '500',
  },
  actionTextActive: {
    color: '#3b82f6',
  },
  connectionCard: {
    backgroundColor: '#1e293b',
    borderRadius: 12,
    padding: 20,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#334155',
  },
  connectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  connectionInfo: {
    flex: 1,
    marginLeft: 12,
  },
  connectionName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 2,
  },
  connectionTitle: {
    fontSize: 14,
    color: '#94a3b8',
    marginBottom: 2,
  },
  mutualText: {
    fontSize: 12,
    color: '#64748b',
  },
  connectButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    padding: 12,
    borderWidth: 1,
    borderColor: '#3b82f6',
    borderRadius: 8,
  },
  connectButtonText: {
    color: '#3b82f6',
    fontSize: 14,
    fontWeight: '600',
  },
  jobCard: {
    backgroundColor: '#1e293b',
    borderRadius: 12,
    padding: 20,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#334155',
  },
  jobHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  companyLogo: {
    width: 50,
    height: 50,
    borderRadius: 8,
    backgroundColor: '#3b82f6',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  logoText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  jobInfo: {
    flex: 1,
  },
  jobTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 4,
  },
  companyName: {
    fontSize: 14,
    color: '#94a3b8',
    marginBottom: 4,
  },
  jobLocation: {
    fontSize: 12,
    color: '#94a3b8',
  },
  jobMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  jobType: {
    fontSize: 14,
    color: '#3b82f6',
    fontWeight: '500',
  },
  jobSalary: {
    fontSize: 14,
    color: '#22c55e',
    fontWeight: '500',
  },
  postedTime: {
    fontSize: 12,
    color: '#64748b',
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