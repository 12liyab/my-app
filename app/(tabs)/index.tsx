import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { Linking, StyleSheet, TouchableOpacity, View } from 'react-native';

import ParallaxScrollView from '@/components/ParallaxScrollView';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { Colors } from '@/constants/Colors';
import { useColorScheme } from '@/hooks/useColorScheme';

export default function HomeScreen() {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];

  const openLinkedIn = () => {
    Linking.openURL('https://www.linkedin.com/in/paa-kwesi-89557b333/');
  };

  const openGitHub = () => {
    Linking.openURL('https://github.com/12liyab');
  };

  const openPortfolio = () => {
    Linking.openURL('https://tachinportfolio.netlify.app/');
  };

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#1a365d', dark: '#0c5268ff' }}
      headerImage={
        <Image
          source={require('@/assets/images/Blue Business Technology Mechanical Gear….jpg')}
          style={styles.headerImage}
          contentFit="cover"
        />
      }>
      
      {/* Hero Section */}
      <ThemedView style={styles.heroContainer}>
        <View style={styles.logoContainer}>
          <Ionicons name="construct" size={64} color="#1a365d" />
        </View>
        <ThemedText type="title" style={styles.mainTitle}>
          KTU Mechatronic Engineers 
        </ThemedText>
        <ThemedText type="subtitle" style={styles.tagline}>
          Innovating the Future of Technology
        </ThemedText>
        <ThemedText style={styles.description}>
          We are a team of passionate mechatronic engineers dedicated to creating 
          cutting-edge solutions that bridge the gap between mechanical, electrical, 
          and software engineering.
        </ThemedText>
      </ThemedView>

      {/* Features Section */}
      <ThemedView style={styles.section}>
        <ThemedText type="title" style={styles.sectionTitle}>
          Our Expertise
        </ThemedText>
        
        <View style={styles.featuresGrid}>
          <View style={styles.featureCard}>
            <Ionicons name="hardware-chip" size={32} color={colors.tint} />
            <ThemedText style={styles.featureTitle}>Robotics & Automation</ThemedText>
            <ThemedText style={styles.featureText}>
              Advanced robotic systems and automated solutions for modern industries
            </ThemedText>
          </View>

          <View style={styles.featureCard}>
            <Ionicons name="code-slash" size={32} color={colors.tint} />
            <ThemedText style={styles.featureTitle}>Software Development</ThemedText>
            <ThemedText style={styles.featureText}>
              Custom software solutions and embedded systems programming
            </ThemedText>
          </View>

          <View style={styles.featureCard}>
            <Ionicons name="build" size={32} color={colors.tint} />
            <ThemedText style={styles.featureTitle}>Mechanical Design</ThemedText>
            <ThemedText style={styles.featureText}>
              Precision engineering and innovative mechanical designs
            </ThemedText>
          </View>

          <View style={styles.featureCard}>
            <Ionicons name="flash" size={32} color={colors.tint} />
            <ThemedText style={styles.featureTitle}>Electrical Systems</ThemedText>
            <ThemedText style={styles.featureText}>
              Circuit design and electrical control systems integration
            </ThemedText>
          </View>
        </View>
      </ThemedView>

      {/* Call to Action Section */}
      <ThemedView style={styles.section}>
        <ThemedText type="title" style={styles.sectionTitle}>
          Get In Touch
        </ThemedText>
        <ThemedText style={styles.ctaText}>
          Ready to bring your ideas to life? Let's collaborate on your next project!
        </ThemedText>
        
        <View style={styles.buttonContainer}>
          <TouchableOpacity 
            style={[styles.button, { backgroundColor: colors.tint }]}
            onPress={openLinkedIn}
          >
            <Ionicons name="logo-linkedin" size={20} color="white" />
            <ThemedText style={styles.buttonText}>LinkedIn</ThemedText>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.button, { backgroundColor: '#333' }]}
            onPress={openGitHub}
          >
            <Ionicons name="logo-github" size={20} color="white" />
            <ThemedText style={styles.buttonText}>GitHub</ThemedText>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.button, { backgroundColor: '#6c5ce7' }]}
            onPress={openPortfolio}
          >
            <Ionicons name="briefcase" size={20} color="white" />
            <ThemedText style={styles.buttonText}>Portfolio</ThemedText>
          </TouchableOpacity>
        </View>
      </ThemedView>

      {/* Stats Section */}
      <ThemedView style={styles.statsSection}>
        <View style={styles.statItem}>
          <ThemedText type="title" style={styles.statNumber}>60+</ThemedText>
          <ThemedText style={styles.statLabel}>Projects Completed</ThemedText>
        </View>
        <View style={styles.statItem}>
          <ThemedText type="title" style={styles.statNumber}>100+</ThemedText>
          <ThemedText style={styles.statLabel}>Happy Clients</ThemedText>
        </View>
        <View style={styles.statItem}>
          <ThemedText type="title" style={styles.statNumber}>5+</ThemedText>
          <ThemedText style={styles.statLabel}>Years Experience</ThemedText>
        </View>
      </ThemedView>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  headerImage: {
    height: 250,
    width: '100%',
    bottom: 0,
    left: 0,
    position: 'absolute',
  },
  heroContainer: {
    alignItems: 'center',
    paddingVertical: 40,
    paddingHorizontal: 20,
    gap: 20,
  },
  logoContainer: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  mainTitle: {
    textAlign: 'center',
    fontSize: 32,
    fontWeight: 'bold',
    color: '#1a365d',
  },
  tagline: {
    textAlign: 'center',
    fontSize: 18,
    color: '#4a5568',
    fontWeight: '600',
  },
  description: {
    textAlign: 'center',
    fontSize: 16,
    lineHeight: 24,
    color: '#718096',
  },
  section: {
    padding: 28,
    marginVertical: 20,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 5,
    borderWidth: 1,
    borderColor: 'rgba(0, 0, 0, 0.08)',
  },
  sectionTitle: {
    textAlign: 'center',
    marginBottom: 24,
    color: '#2d3748',
  },
  featuresGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 20,
  },
  featureCard: {
    width: '45%',
    minWidth: 160,
    backgroundColor: 'white',
    padding: 24,
    borderRadius: 16,
    alignItems: 'center',
    gap: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
    borderWidth: 1,
    borderColor: 'rgba(0, 0, 0, 0.05)',
  },
  featureTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#1a365d',
    lineHeight: 22,
  },
  featureText: {
    fontSize: 14,
    textAlign: 'center',
    color: '#4a5568',
    lineHeight: 20,
  },
  ctaText: {
    textAlign: 'center',
    fontSize: 16,
    color: '#4a5568',
    marginBottom: 24,
    lineHeight: 24,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 12,
    flexWrap: 'wrap',
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    gap: 8,
    minWidth: 120,
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 14,
  },
  statsSection: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    padding: 24,
    backgroundColor: 'rgba(26, 54, 93, 0.9)',
    borderRadius: 16,
    marginVertical: 16,
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    color: 'white',
    fontSize: 28,
    fontWeight: 'bold',
  },
  statLabel: {
    color: 'rgba(255, 255, 255, 0.8)',
    fontSize: 14,
    marginTop: 4,
  },
});
