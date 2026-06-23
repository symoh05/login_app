import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, FlatList, TextInput, Modal } from 'react-native';
import { router } from 'expo-router';
import { FontAwesome5 } from '@expo/vector-icons';
import CustomAlert from '../components/CustomAlert';

export default function JobsScreen() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilterModal, setShowFilterModal] = useState(false);
  const [selectedFilters, setSelectedFilters] = useState({
    jobType: [] as string[],
    salaryRange: '',
    location: '',
    experience: ''
  });
  const [alert, setAlert] = useState({
    visible: false,
    title: '',
    message: '',
    type: 'info' as 'success' | 'error' | 'warning' | 'info'
  });

  const [jobListings, setJobListings] = useState([
    {
      id: 1,
      title: 'Senior React Native Developer',
      company: 'Safaricom PLC',
      location: 'Nairobi, Kenya',
      type: 'Full-time',
      salary: 'KSh 250,000 - 350,000',
      posted: '1 day ago',
      logo: 'SP',
      description: 'We are looking for an experienced React Native developer to join our mobile team. You will be responsible for building and maintaining our flagship mobile applications.',
      requirements: ['5+ years React Native experience', 'TypeScript proficiency', 'Redux/MobX state management'],
      applied: false,
      experience: 'Senior',
      remote: false
    },
    {
      id: 2,
      title: 'Backend Node.js Engineer',
      company: 'Andela Kenya',
      location: 'Remote',
      type: 'Contract',
      salary: 'KSh 180,000 - 250,000',
      posted: '2 days ago',
      logo: 'AK',
      description: 'Join our distributed team working on cutting-edge backend systems. Experience with microservices and cloud infrastructure required.',
      requirements: ['4+ years Node.js', 'PostgreSQL/MongoDB', 'Docker & Kubernetes'],
      applied: true,
      experience: 'Mid-level',
      remote: true
    },
    {
      id: 3,
      title: 'UI/UX Designer',
      company: 'Fintech Startup',
      location: 'Nairobi, Kenya',
      type: 'Full-time',
      salary: 'KSh 150,000 - 220,000',
      posted: '3 days ago',
      logo: 'FS',
      description: 'Design beautiful and intuitive user experiences for our financial products. Work closely with product and engineering teams.',
      requirements: ['3+ years UI/UX design', 'Figma/Sketch proficiency', 'Portfolio required'],
      applied: false,
      experience: 'Mid-level',
      remote: false
    },
    {
      id: 4,
      title: 'DevOps Engineer',
      company: 'Microsoft Kenya',
      location: 'Nairobi, Kenya',
      type: 'Full-time',
      salary: 'KSh 300,000 - 450,000',
      posted: '1 week ago',
      logo: 'MS',
      description: 'Manage and scale our cloud infrastructure on Azure. Implement CI/CD pipelines and ensure system reliability.',
      requirements: ['AWS/Azure experience', 'Terraform/Ansible', 'Monitoring tools'],
      applied: false,
      experience: 'Senior',
      remote: false
    },
    {
      id: 5,
      title: 'Junior Frontend Developer',
      company: 'Tech Startup',
      location: 'Remote',
      type: 'Full-time',
      salary: 'KSh 80,000 - 120,000',
      posted: '2 days ago',
      logo: 'TS',
      description: 'Great opportunity for a junior developer to grow their skills in a fast-paced startup environment.',
      requirements: ['1+ years React experience', 'JavaScript fundamentals', 'Willingness to learn'],
      applied: false,
      experience: 'Junior',
      remote: true
    }
  ]);

  const showAlert = (title: string, message: string, type: 'success' | 'error' | 'warning' | 'info' = 'info') => {
    setAlert({ visible: true, title, message, type });
  };

  const hideAlert = () => {
    setAlert({ ...alert, visible: false });
  };

  const handleApply = (jobId: number) => {
    setJobListings(jobs => 
      jobs.map(job => 
        job.id === jobId 
          ? { ...job, applied: true }
          : job
      )
    );
    showAlert('Application Sent', 'Your job application has been submitted successfully!', 'success');
  };

  const handleFilterPress = () => {
    setShowFilterModal(true);
  };

  const handleFilterApply = () => {
    setShowFilterModal(false);
    showAlert('Filters Applied', 'Your job filters have been applied successfully!', 'success');
  };

  const handleFilterReset = () => {
    setSelectedFilters({
      jobType: [],
      salaryRange: '',
      location: '',
      experience: ''
    });
  };

  const toggleJobType = (type: string) => {
    setSelectedFilters(prev => ({
      ...prev,
      jobType: prev.jobType.includes(type)
        ? prev.jobType.filter(t => t !== type)
        : [...prev.jobType, type]
    }));
  };

  // Filter jobs based on active filter and search query
  const filteredJobs = jobListings.filter(job => {
    // Search filter
    const matchesSearch = searchQuery === '' || 
      job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.location.toLowerCase().includes(searchQuery.toLowerCase());

    // Tab filter
    let matchesTab = true;
    switch (activeFilter) {
      case 'remote':
        matchesTab = job.remote;
        break;
      case 'fulltime':
        matchesTab = job.type === 'Full-time';
        break;
      case 'contract':
        matchesTab = job.type === 'Contract';
        break;
      default:
        matchesTab = true;
    }

    // Advanced filters
    const matchesJobType = selectedFilters.jobType.length === 0 || selectedFilters.jobType.includes(job.type);
    const matchesExperience = !selectedFilters.experience || job.experience === selectedFilters.experience;
    const matchesLocation = !selectedFilters.location || job.location.includes(selectedFilters.location);

    return matchesSearch && matchesTab && matchesJobType && matchesExperience && matchesLocation;
  });

  const renderJob = ({ item }: { item: any }) => (
    <View style={styles.jobCard}>
      <View style={styles.jobHeader}>
        <View style={styles.companyLogo}>
          <Text style={styles.logoText}>{item.logo}</Text>
        </View>
        <View style={styles.jobInfo}>
          <Text style={styles.jobTitle}>{item.title}</Text>
          <Text style={styles.companyName}>{item.company}</Text>
          <Text style={styles.jobLocation}>
            <FontAwesome5 name="map-marker-alt" size={12} color="#94a3b8" /> {item.location}
            {item.remote && ' • Remote'}
          </Text>
        </View>
      </View>
      
      <View style={styles.jobMeta}>
        <View style={styles.jobType}>
          <Text style={styles.jobTypeText}>{item.type}</Text>
        </View>
        <Text style={styles.jobSalary}>{item.salary}</Text>
      </View>
      
      <Text style={styles.jobDescription} numberOfLines={2}>
        {item.description}
      </Text>
      
      <View style={styles.requirements}>
        {item.requirements.slice(0, 2).map((req: string, index: number) => (
          <View key={index} style={styles.requirementTag}>
            <FontAwesome5 name="check" size={10} color="#22c55e" />
            <Text style={styles.requirementText}>{req}</Text>
          </View>
        ))}
        {item.requirements.length > 2 && (
          <Text style={styles.moreRequirements}>+{item.requirements.length - 2} more</Text>
        )}
      </View>
      
      <View style={styles.jobFooter}>
        <Text style={styles.postedTime}>{item.posted}</Text>
        {item.applied ? (
          <TouchableOpacity style={styles.appliedButton}>
            <FontAwesome5 name="check" size={14} color="#22c55e" />
            <Text style={styles.appliedButtonText}>Applied</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity 
            style={styles.applyButton}
            onPress={() => handleApply(item.id)}
          >
            <FontAwesome5 name="paper-plane" size={14} color="#ffffff" />
            <Text style={styles.applyButtonText}>Apply Now</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );

  const FilterModal = () => (
    <Modal
      visible={showFilterModal}
      animationType="slide"
      transparent={true}
      onRequestClose={() => setShowFilterModal(false)}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Filter Jobs</Text>
            <TouchableOpacity onPress={() => setShowFilterModal(false)}>
              <FontAwesome5 name="times" size={20} color="#94a3b8" />
            </TouchableOpacity>
          </View>

          <ScrollView style={styles.modalBody}>
            {/* Job Type Filter */}
            <View style={styles.filterSection}>
              <Text style={styles.filterSectionTitle}>Job Type</Text>
              <View style={styles.filterOptions}>
                {['Full-time', 'Contract', 'Part-time', 'Internship'].map(type => (
                  <TouchableOpacity
                    key={type}
                    style={[
                      styles.filterOption,
                      selectedFilters.jobType.includes(type) && styles.filterOptionActive
                    ]}
                    onPress={() => toggleJobType(type)}
                  >
                    <Text style={[
                      styles.filterOptionText,
                      selectedFilters.jobType.includes(type) && styles.filterOptionTextActive
                    ]}>
                      {type}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            {/* Experience Level */}
            <View style={styles.filterSection}>
              <Text style={styles.filterSectionTitle}>Experience Level</Text>
              <View style={styles.filterOptions}>
                {['Junior', 'Mid-level', 'Senior'].map(level => (
                  <TouchableOpacity
                    key={level}
                    style={[
                      styles.filterOption,
                      selectedFilters.experience === level && styles.filterOptionActive
                    ]}
                    onPress={() => setSelectedFilters(prev => ({ ...prev, experience: level }))}
                  >
                    <Text style={[
                      styles.filterOptionText,
                      selectedFilters.experience === level && styles.filterOptionTextActive
                    ]}>
                      {level}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            {/* Location Filter */}
            <View style={styles.filterSection}>
              <Text style={styles.filterSectionTitle}>Location</Text>
              <View style={styles.filterOptions}>
                {['Nairobi', 'Remote', 'Mombasa', 'Kisumu'].map(location => (
                  <TouchableOpacity
                    key={location}
                    style={[
                      styles.filterOption,
                      selectedFilters.location === location && styles.filterOptionActive
                    ]}
                    onPress={() => setSelectedFilters(prev => ({ ...prev, location }))}
                  >
                    <Text style={[
                      styles.filterOptionText,
                      selectedFilters.location === location && styles.filterOptionTextActive
                    ]}>
                      {location}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          </ScrollView>

          <View style={styles.modalFooter}>
            <TouchableOpacity 
              style={styles.resetButton}
              onPress={handleFilterReset}
            >
              <Text style={styles.resetButtonText}>Reset</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.applyFilterButton}
              onPress={handleFilterApply}
            >
              <Text style={styles.applyFilterButtonText}>Apply Filters</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <FontAwesome5 name="chevron-left" size={20} color="#3b82f6" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Jobs</Text>
        <TouchableOpacity 
          style={styles.filterButton}
          onPress={handleFilterPress}
        >
          <FontAwesome5 name="sliders-h" size={20} color="#3b82f6" />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <FontAwesome5 name="search" size={16} color="#94a3b8" style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search for jobs, companies..."
            placeholderTextColor="#94a3b8"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>

        {/* Filter Tabs */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterContainer}>
          <TouchableOpacity 
            style={[styles.filterTab, activeFilter === 'all' && styles.activeFilterTab]}
            onPress={() => setActiveFilter('all')}
          >
            <Text style={[styles.filterText, activeFilter === 'all' && styles.activeFilterText]}>
              All Jobs
            </Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={[styles.filterTab, activeFilter === 'remote' && styles.activeFilterTab]}
            onPress={() => setActiveFilter('remote')}
          >
            <Text style={[styles.filterText, activeFilter === 'remote' && styles.activeFilterText]}>
              Remote
            </Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={[styles.filterTab, activeFilter === 'fulltime' && styles.activeFilterTab]}
            onPress={() => setActiveFilter('fulltime')}
          >
            <Text style={[styles.filterText, activeFilter === 'fulltime' && styles.activeFilterText]}>
              Full-time
            </Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={[styles.filterTab, activeFilter === 'contract' && styles.activeFilterTab]}
            onPress={() => setActiveFilter('contract')}
          >
            <Text style={[styles.filterText, activeFilter === 'contract' && styles.activeFilterText]}>
              Contract
            </Text>
          </TouchableOpacity>
        </ScrollView>

        {/* Results Count */}
        <View style={styles.resultsCount}>
          <Text style={styles.resultsCountText}>
            {filteredJobs.length} job{filteredJobs.length !== 1 ? 's' : ''} found
          </Text>
        </View>

        {/* Job Listings */}
        <View style={styles.jobsSection}>
          <FlatList
            data={filteredJobs}
            renderItem={renderJob}
            keyExtractor={item => item.id.toString()}
            scrollEnabled={false}
            showsVerticalScrollIndicator={false}
          />
        </View>
      </ScrollView>

      {/* Filter Modal */}
      <FilterModal />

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
          <FontAwesome5 name="briefcase" size={20} color="#3b82f6" />
          <Text style={styles.navTextActive}>Jobs</Text>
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
  filterButton: {
    padding: 8,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
    paddingBottom: 80,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1e293b',
    borderRadius: 12,
    paddingHorizontal: 15,
    marginVertical: 20,
    borderWidth: 1,
    borderColor: '#334155',
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    padding: 15,
    fontSize: 16,
    color: '#ffffff',
  },
  filterContainer: {
    marginBottom: 15,
  },
  filterTab: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    marginRight: 10,
    borderRadius: 20,
    backgroundColor: '#1e293b',
    borderWidth: 1,
    borderColor: '#334155',
  },
  activeFilterTab: {
    backgroundColor: '#3b82f6',
    borderColor: '#3b82f6',
  },
  filterText: {
    fontSize: 14,
    color: '#94a3b8',
    fontWeight: '500',
  },
  activeFilterText: {
    color: '#ffffff',
  },
  resultsCount: {
    marginBottom: 15,
  },
  resultsCountText: {
    fontSize: 14,
    color: '#94a3b8',
  },
  jobsSection: {
    marginBottom: 20,
  },
  jobCard: {
    backgroundColor: '#1e293b',
    borderRadius: 12,
    padding: 20,
    marginBottom: 15,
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
    fontSize: 18,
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
    marginBottom: 12,
  },
  jobType: {
    backgroundColor: 'rgba(59, 130, 246, 0.1)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
  },
  jobTypeText: {
    color: '#3b82f6',
    fontSize: 12,
    fontWeight: '500',
  },
  jobSalary: {
    fontSize: 14,
    color: '#22c55e',
    fontWeight: '500',
  },
  jobDescription: {
    fontSize: 14,
    color: '#e2e8f0',
    lineHeight: 20,
    marginBottom: 12,
  },
  requirements: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 15,
  },
  requirementTag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(34, 197, 94, 0.1)',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 6,
  },
  requirementText: {
    fontSize: 12,
    color: '#22c55e',
    fontWeight: '500',
  },
  moreRequirements: {
    fontSize: 12,
    color: '#94a3b8',
    fontStyle: 'italic',
  },
  jobFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  postedTime: {
    fontSize: 12,
    color: '#64748b',
  },
  applyButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#3b82f6',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
  },
  applyButtonText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '600',
  },
  appliedButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: 'rgba(34, 197, 94, 0.1)',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#22c55e',
  },
  appliedButtonText: {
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
  // Modal Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#1e293b',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: '80%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#334155',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  modalBody: {
    padding: 20,
  },
  modalFooter: {
    flexDirection: 'row',
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: '#334155',
    gap: 10,
  },
  filterSection: {
    marginBottom: 25,
  },
  filterSectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#ffffff',
    marginBottom: 12,
  },
  filterOptions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  filterOption: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: '#334155',
    borderWidth: 1,
    borderColor: '#475569',
  },
  filterOptionActive: {
    backgroundColor: '#3b82f6',
    borderColor: '#3b82f6',
  },
  filterOptionText: {
    fontSize: 14,
    color: '#94a3b8',
    fontWeight: '500',
  },
  filterOptionTextActive: {
    color: '#ffffff',
  },
  resetButton: {
    flex: 1,
    padding: 15,
    borderRadius: 8,
    backgroundColor: '#334155',
    alignItems: 'center',
  },
  resetButtonText: {
    color: '#94a3b8',
    fontSize: 16,
    fontWeight: '600',
  },
  applyFilterButton: {
    flex: 2,
    padding: 15,
    borderRadius: 8,
    backgroundColor: '#3b82f6',
    alignItems: 'center',
  },
  applyFilterButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
});