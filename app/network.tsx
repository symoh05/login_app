import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, FlatList } from 'react-native';
import { router } from 'expo-router';
import { FontAwesome5 } from '@expo/vector-icons';
import CustomAlert from '../components/CustomAlert';

export default function NetworkScreen() {
  const [alert, setAlert] = useState({
    visible: false,
    title: '',
    message: '',
    type: 'info' as 'success' | 'error' | 'warning' | 'info'
  });

  const [connections, setConnections] = useState([
    {
      id: 1,
      name: 'Mike Kamau',
      title: 'Full Stack Developer at Safaricom',
      avatar: 'MK',
      mutual: 5,
      connected: false
    },
    {
      id: 2,
      name: 'Lisa Akinyi',
      title: 'Mobile App Developer at Andela',
      avatar: 'LA',
      mutual: 3,
      connected: false
    },
    {
      id: 3,
      name: 'James Mutisya',
      title: 'DevOps Engineer at Microsoft',
      avatar: 'JM',
      mutual: 8,
      connected: true
    },
    {
      id: 4,
      name: 'Grace Wanjiku',
      title: 'UI/UX Designer at Fintech Startup',
      avatar: 'GW',
      mutual: 2,
      connected: true
    },
    {
      id: 5,
      name: 'Brian Otieno',
      title: 'Backend Engineer at Google',
      avatar: 'BO',
      mutual: 12,
      connected: false
    }
  ]);

  const showAlert = (title: string, message: string, type: 'success' | 'error' | 'warning' | 'info' = 'info') => {
    setAlert({ visible: true, title, message, type });
  };

  const hideAlert = () => {
    setAlert({ ...alert, visible: false });
  };

  const handleConnect = (connectionId: number) => {
    setConnections(connections => 
      connections.map(conn => 
        conn.id === connectionId 
          ? { ...conn, connected: true }
          : conn
      )
    );
    showAlert('Connection Sent', 'Your connection request has been sent successfully!', 'success');
  };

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
      
      {item.connected ? (
        <TouchableOpacity style={styles.connectedButton}>
          <FontAwesome5 name="check" size={14} color="#22c55e" />
          <Text style={styles.connectedButtonText}>Connected</Text>
        </TouchableOpacity>
      ) : (
        <TouchableOpacity 
          style={styles.connectButton}
          onPress={() => handleConnect(item.id)}
        >
          <FontAwesome5 name="user-plus" size={14} color="#3b82f6" />
          <Text style={styles.connectButtonText}>Connect</Text>
        </TouchableOpacity>
      )}
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <FontAwesome5 name="chevron-left" size={20} color="#3b82f6" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>My Network</Text>
        <TouchableOpacity style={styles.searchButton}>
          <FontAwesome5 name="search" size={20} color="#3b82f6" />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Network Stats */}
        <View style={styles.statsSection}>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>147</Text>
            <Text style={styles.statLabel}>Connections</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>89</Text>
            <Text style={styles.statLabel}>Following</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>234</Text>
            <Text style={styles.statLabel}>Followers</Text>
          </View>
        </View>

        {/* Connection Requests */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Connection Requests</Text>
            <Text style={styles.sectionCount}>3</Text>
          </View>
          <Text style={styles.emptyText}>No pending connection requests</Text>
        </View>

        {/* People You May Know */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>People You May Know</Text>
            <TouchableOpacity>
              <Text style={styles.seeAllText}>See all</Text>
            </TouchableOpacity>
          </View>
          
          <FlatList
            data={connections}
            renderItem={renderConnection}
            keyExtractor={item => item.id.toString()}
            scrollEnabled={false}
            showsVerticalScrollIndicator={false}
          />
        </View>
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
          <FontAwesome5 name="users" size={20} color="#3b82f6" />
          <Text style={styles.navTextActive}>Network</Text>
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
  searchButton: {
    padding: 8,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
    paddingBottom: 80,
  },
  statsSection: {
    flexDirection: 'row',
    backgroundColor: '#1e293b',
    borderRadius: 12,
    padding: 20,
    marginVertical: 20,
    borderWidth: 1,
    borderColor: '#334155',
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statDivider: {
    width: 1,
    backgroundColor: '#334155',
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
  section: {
    marginBottom: 25,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  sectionCount: {
    fontSize: 14,
    color: '#3b82f6',
    fontWeight: '600',
  },
  seeAllText: {
    fontSize: 14,
    color: '#3b82f6',
    fontWeight: '500',
  },
  emptyText: {
    textAlign: 'center',
    color: '#94a3b8',
    fontSize: 16,
    padding: 40,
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
  connectionInfo: {
    flex: 1,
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
  connectedButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    padding: 12,
    borderWidth: 1,
    borderColor: '#22c55e',
    borderRadius: 8,
  },
  connectedButtonText: {
    color: '#22c55e',
    fontSize: 14,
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