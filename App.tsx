import { StatusBar } from 'expo-status-bar';
import { useMemo, useState } from 'react';
import {
  FlatList,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { CATEGORIES, INITIAL_SERVICES } from './src/data/services';
import { NewServiceInput, Service, ServiceCategory } from './src/types/service';
import {
  filterServices,
  getNearestEmergencyService,
  isNewServiceInputValid,
} from './src/utils/serviceUtils';

const DEFAULT_FORM_STATE: NewServiceInput = {
  name: '',
  category: 'Hospital',
  distanceKm: '',
  phone: '',
};

export default function App() {
  const [services, setServices] = useState<Service[]>(INITIAL_SERVICES);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<ServiceCategory | 'All'>('All');
  const [formState, setFormState] = useState<NewServiceInput>(DEFAULT_FORM_STATE);
  const [formError, setFormError] = useState<string | null>(null);

  const filteredServices = useMemo(
    () => filterServices(services, selectedCategory, searchTerm),
    [searchTerm, selectedCategory, services]
  );

  const nearestEmergency = useMemo(
    () => getNearestEmergencyService(services),
    [services]
  );

  const communitySubmissionCount = useMemo(
    () => services.filter((service) => !service.verified).length,
    [services]
  );

  const addService = () => {
    if (!isNewServiceInputValid(formState)) {
      setFormError('Enter a valid name, phone number, and non-negative distance.');
      return;
    }

    const createdService: Service = {
      id: `svc-${Date.now()}`,
      name: formState.name.trim(),
      category: formState.category,
      distanceKm: Number.parseFloat(formState.distanceKm),
      phone: formState.phone.trim(),
      verified: false,
      createdAt: new Date().toISOString(),
    };

    setServices((current) => [...current, createdService]);
    setFormState(DEFAULT_FORM_STATE);
    setFormError(null);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />
      <ScrollView contentContainerStyle={styles.screenContent}>
        <Text style={styles.heading}>ServiceFind</Text>
        <Text style={styles.subheading}>Find local critical services and contribute new ones.</Text>

        <View style={styles.emergencyCard}>
          <Text style={styles.emergencyTitle}>Emergency Mode</Text>
          {nearestEmergency ? (
            <>
              <Text style={styles.emergencyText}>
                Nearest critical service: {nearestEmergency.name} ({nearestEmergency.distanceKm.toFixed(1)} km)
              </Text>
              <Text style={styles.emergencyText}>Call: {nearestEmergency.phone}</Text>
            </>
          ) : (
            <Text style={styles.emergencyText}>No emergency services available yet.</Text>
          )}
        </View>

        <View style={styles.summaryCard}>
          <Text style={styles.summaryTitle}>Community Queue</Text>
          <Text style={styles.summaryText}>
            {communitySubmissionCount} service submissions are awaiting verification.
          </Text>
        </View>

        <TextInput
          style={styles.searchInput}
          value={searchTerm}
          onChangeText={setSearchTerm}
          placeholder="Search services..."
          placeholderTextColor="#6b7280"
        />

        <View style={styles.filterRow}>
          {CATEGORIES.map((category) => {
            const active = category === selectedCategory;
            return (
              <Pressable
                key={category}
                onPress={() => setSelectedCategory(category)}
                style={[styles.filterChip, active && styles.filterChipActive]}
              >
                <Text style={[styles.filterText, active && styles.filterTextActive]}>{category}</Text>
              </Pressable>
            );
          })}
        </View>

        <FlatList
          data={filteredServices}
          keyExtractor={(item) => item.id}
          scrollEnabled={false}
          contentContainerStyle={styles.listContent}
          ListEmptyComponent={<Text style={styles.emptyState}>No services match this filter.</Text>}
          renderItem={({ item }) => (
            <View style={styles.serviceCard}>
              <View style={styles.serviceHeader}>
                <Text style={styles.serviceName}>{item.name}</Text>
                <Text style={styles.serviceDistance}>{item.distanceKm.toFixed(1)} km</Text>
              </View>
              <Text style={styles.meta}>{item.category}</Text>
              <Text style={styles.meta}>Phone: {item.phone}</Text>
              <Text style={[styles.verification, item.verified ? styles.verified : styles.unverified]}>
                {item.verified ? 'Verified listing' : 'Community submitted'}
              </Text>
            </View>
          )}
        />

        <View style={styles.formSection}>
          <Text style={styles.formTitle}>Add New Service</Text>
          <TextInput
            style={styles.input}
            value={formState.name}
            onChangeText={(text) => setFormState((current) => ({ ...current, name: text }))}
            placeholder="Service name"
            placeholderTextColor="#6b7280"
          />
          <TextInput
            style={styles.input}
            value={formState.phone}
            onChangeText={(text) => setFormState((current) => ({ ...current, phone: text }))}
            placeholder="Phone number"
            placeholderTextColor="#6b7280"
          />
          <TextInput
            style={styles.input}
            value={formState.distanceKm}
            onChangeText={(text) => setFormState((current) => ({ ...current, distanceKm: text }))}
            placeholder="Distance in km"
            keyboardType="decimal-pad"
            placeholderTextColor="#6b7280"
          />

          <View style={styles.filterRow}>
            {CATEGORIES.filter((category) => category !== 'All').map((category) => {
              const active = category === formState.category;
              return (
                <Pressable
                  key={`form-${category}`}
                  onPress={() =>
                    setFormState((current) => ({
                      ...current,
                      category: category as ServiceCategory,
                    }))
                  }
                  style={[styles.filterChip, active && styles.filterChipActive]}
                >
                  <Text style={[styles.filterText, active && styles.filterTextActive]}>{category}</Text>
                </Pressable>
              );
            })}
          </View>

          {formError ? <Text style={styles.errorText}>{formError}</Text> : null}

          <Pressable style={styles.submitButton} onPress={addService}>
            <Text style={styles.submitButtonText}>Queue Local Submission</Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f4f8ff',
  },
  screenContent: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 28,
  },
  heading: {
    fontSize: 28,
    fontWeight: '700',
    color: '#0f172a',
  },
  subheading: {
    fontSize: 14,
    color: '#334155',
    marginTop: 4,
    marginBottom: 12,
  },
  emergencyCard: {
    backgroundColor: '#fee2e2',
    borderWidth: 1,
    borderColor: '#ef4444',
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
  },
  emergencyTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#7f1d1d',
    marginBottom: 4,
  },
  emergencyText: {
    color: '#991b1b',
    fontSize: 13,
  },
  summaryCard: {
    backgroundColor: '#eff6ff',
    borderWidth: 1,
    borderColor: '#bfdbfe',
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
  },
  summaryTitle: {
    color: '#1e3a8a',
    fontWeight: '700',
    marginBottom: 2,
  },
  summaryText: {
    color: '#1e40af',
    fontSize: 13,
  },
  searchInput: {
    backgroundColor: '#ffffff',
    borderColor: '#cbd5e1',
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    color: '#0f172a',
    marginBottom: 10,
  },
  filterRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 10,
  },
  filterChip: {
    borderWidth: 1,
    borderColor: '#94a3b8',
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginRight: 8,
    marginBottom: 8,
    backgroundColor: '#ffffff',
  },
  filterChipActive: {
    backgroundColor: '#1d4ed8',
    borderColor: '#1d4ed8',
  },
  filterText: {
    color: '#334155',
    fontWeight: '600',
    fontSize: 12,
  },
  filterTextActive: {
    color: '#ffffff',
  },
  listContent: {
    paddingBottom: 12,
  },
  serviceCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#dbeafe',
    padding: 12,
    marginBottom: 10,
  },
  serviceHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  serviceName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0f172a',
    flex: 1,
    marginRight: 8,
  },
  serviceDistance: {
    fontSize: 13,
    color: '#1d4ed8',
    fontWeight: '700',
  },
  meta: {
    fontSize: 13,
    color: '#334155',
  },
  verification: {
    marginTop: 6,
    fontSize: 12,
    fontWeight: '600',
  },
  verified: {
    color: '#166534',
  },
  unverified: {
    color: '#92400e',
  },
  emptyState: {
    textAlign: 'center',
    color: '#475569',
    marginTop: 24,
    fontSize: 14,
  },
  formSection: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#dbeafe',
    borderRadius: 12,
    padding: 12,
    marginTop: 8,
  },
  formTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0f172a',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#ffffff',
    borderColor: '#cbd5e1',
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    color: '#0f172a',
    marginBottom: 8,
  },
  errorText: {
    color: '#b91c1c',
    marginBottom: 8,
    fontSize: 12,
    fontWeight: '600',
  },
  submitButton: {
    backgroundColor: '#1d4ed8',
    borderRadius: 10,
    paddingVertical: 10,
    alignItems: 'center',
  },
  submitButtonText: {
    color: '#ffffff',
    fontWeight: '700',
  },
});
