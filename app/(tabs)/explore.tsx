import { useEffect, useRef, useState } from 'react';
import { Animated, StyleSheet, TextInput, TouchableOpacity, View } from 'react-native';

import ParallaxScrollView from '@/components/ParallaxScrollView';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { IconSymbol } from '@/components/ui/IconSymbol';

export default function TabTwoScreen() {
  const [time, setTime] = useState(new Date());
  const [hours, setHours] = useState(time.getHours());
  const [minutes, setMinutes] = useState(time.getMinutes());
  const [seconds, setSeconds] = useState(time.getSeconds());
  const [day, setDay] = useState(time.getDate());
  const [month, setMonth] = useState(time.getMonth() + 1); // Months are 0-indexed
  const [year, setYear] = useState(time.getFullYear());
  const [isClockRunning, setIsClockRunning] = useState(false);
  const [fuelPrice, setFuelPrice] = useState('');
  const [playerIn, setPlayerIn] = useState('');
  const [playerOut, setPlayerOut] = useState('');
  const [substitutions, setSubstitutions] = useState<Array<{in: string, out: string}>>([]);
  const [currentAnimation, setCurrentAnimation] = useState<string>('');
  const fadeAnim = useState(new Animated.Value(0))[0];
  const scaleAnim = useState(new Animated.Value(1))[0];
  const rotateAnim = useState(new Animated.Value(0))[0];
  const intervalRef = useRef<number | null>(null);

  const updateTime = () => {
    const newTime = new Date();
    newTime.setHours(hours);
    newTime.setMinutes(minutes);
    newTime.setSeconds(seconds);
    setTime(newTime);
  };

  const updateDate = () => {
    const newTime = new Date(time);
    newTime.setDate(day);
    newTime.setMonth(month - 1); // Convert back to 0-indexed month
    newTime.setFullYear(year);
    setTime(newTime);
  };

  const startClock = () => {
    if (!isClockRunning) {
      setIsClockRunning(true);
      intervalRef.current = setInterval(() => {
        setTime(prevTime => {
          const newTime = new Date(prevTime);
          newTime.setSeconds(newTime.getSeconds() + 1);
          return newTime;
        });
      }, 1000);
    }
  };

  const stopClock = () => {
    if (isClockRunning && intervalRef.current) {
      clearInterval(intervalRef.current);
      setIsClockRunning(false);
    }
  };

  useEffect(() => {
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);

  const addSubstitution = () => {
    if (playerIn && playerOut) {
      setSubstitutions(prev => [...prev, { in: playerIn, out: playerOut }]);
      setPlayerIn('');
      setPlayerOut('');
    }
  };

  const clearSubstitutions = () => {
    setSubstitutions([]);
  };

  const playAnimation = (animationType: string) => {
    setCurrentAnimation(animationType);
    
    // Reset animations
    fadeAnim.setValue(0);
    scaleAnim.setValue(1);
    rotateAnim.setValue(0);

    switch (animationType) {
      case 'fade':
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }).start();
        break;
      case 'scale':
        Animated.spring(scaleAnim, {
          toValue: 2,
          friction: 3,
          useNativeDriver: true,
        }).start(() => {
          Animated.spring(scaleAnim, {
            toValue: 1,
            friction: 3,
            useNativeDriver: true,
          }).start();
        });
        break;
      case 'rotate':
        Animated.timing(rotateAnim, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }).start(() => {
          rotateAnim.setValue(0);
        });
        break;
      case 'bounce':
        Animated.sequence([
          Animated.timing(scaleAnim, {
            toValue: 1.2,
            duration: 200,
            useNativeDriver: true,
          }),
          Animated.timing(scaleAnim, {
            toValue: 0.8,
            duration: 200,
            useNativeDriver: true,
          }),
          Animated.timing(scaleAnim, {
            toValue: 1,
            duration: 200,
            useNativeDriver: true,
          })
        ]).start();
        break;
      case 'slide':
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 500,
          useNativeDriver: true,
        }).start();
        break;
      case 'flip':
        Animated.timing(rotateAnim, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }).start(() => {
          rotateAnim.setValue(0);
        });
        break;
      case 'pulse':
        Animated.loop(
          Animated.sequence([
            Animated.timing(scaleAnim, {
              toValue: 1.1,
              duration: 500,
              useNativeDriver: true,
            }),
            Animated.timing(scaleAnim, {
              toValue: 1,
              duration: 500,
              useNativeDriver: true,
            })
          ]),
          { iterations: 3 }
        ).start();
        break;
      case 'shake':
        Animated.sequence([
          Animated.timing(fadeAnim, {
            toValue: 0.1,
            duration: 100,
            useNativeDriver: true,
          }),
          Animated.timing(fadeAnim, {
            toValue: 1,
            duration: 100,
            useNativeDriver: true,
          })
        ]).start();
        break;
      case 'zoom':
        Animated.spring(scaleAnim, {
          toValue: 1.5,
          friction: 2,
          useNativeDriver: true,
        }).start(() => {
          Animated.spring(scaleAnim, {
            toValue: 1,
            friction: 2,
            useNativeDriver: true,
          }).start();
        });
        break;
      case 'wiggle':
        Animated.sequence([
          Animated.timing(rotateAnim, {
            toValue: 0.1,
            duration: 100,
            useNativeDriver: true,
          }),
          Animated.timing(rotateAnim, {
            toValue: -0.1,
            duration: 100,
            useNativeDriver: true,
          }),
          Animated.timing(rotateAnim, {
            toValue: 0,
            duration: 100,
            useNativeDriver: true,
          })
        ]).start();
        break;
    }
  };

  const getInterpolatedRotation = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg']
  });

  const getInterpolatedScale = scaleAnim.interpolate({
    inputRange: [0, 1, 2],
    outputRange: [0, 1, 2]
  });

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#D0D0D0', dark: '#353636' }}
      headerImage={
        <IconSymbol
          size={310}
          color="#808080"
          name="chevron.left.forwardslash.chevron.right"
          style={styles.headerImage}
        />
      }>
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">Time & Date Manager</ThemedText>
        <ThemedText type="default" style={styles.subtitleText}>
          Complete time and date control interface
        </ThemedText>
      </ThemedView>
      
      {/* Current Date & Time Display */}
      <ThemedView style={styles.sectionContainer}>
        <ThemedText type="subtitle">Current Date & Time</ThemedText>
        <ThemedText type="defaultSemiBold" style={styles.currentDateTime}>
          {time.toLocaleDateString()} - {time.toLocaleTimeString()}
        </ThemedText>
      </ThemedView>

      {/* Time Control Section */}
      <ThemedView style={styles.sectionContainer}>
        <ThemedText type="subtitle">Time Control</ThemedText>
        
        {/* Set Time */}
        <View style={styles.subSection}>
          <ThemedText style={styles.sectionHeader}>Set Time</ThemedText>
          <View style={styles.inputRow}>
            <View style={styles.inputGroup}>
              <ThemedText style={styles.inputLabel}>Hours (0-23):</ThemedText>
              <TextInput
                style={styles.input}
                value={String(hours)}
                onChangeText={text => setHours(Number(text))}
                keyboardType="numeric"
                maxLength={2}
              />
            </View>
            <View style={styles.inputGroup}>
              <ThemedText style={styles.inputLabel}>Minutes (0-59):</ThemedText>
              <TextInput
                style={styles.input}
                value={String(minutes)}
                onChangeText={text => setMinutes(Number(text))}
                keyboardType="numeric"
                maxLength={2}
              />
            </View>
            <View style={styles.inputGroup}>
              <ThemedText style={styles.inputLabel}>Seconds (0-59):</ThemedText>
              <TextInput
                style={styles.input}
                value={String(seconds)}
                onChangeText={text => setSeconds(Number(text))}
                keyboardType="numeric"
                maxLength={2}
              />
            </View>
          </View>
          <TouchableOpacity style={styles.primaryButton} onPress={updateTime}>
            <ThemedText style={styles.buttonText}>Update Time</ThemedText>
          </TouchableOpacity>
        </View>

        {/* Set Date */}
        <View style={styles.subSection}>
          <ThemedText style={styles.sectionHeader}>Set Date</ThemedText>
          <View style={styles.inputRow}>
            <View style={styles.inputGroup}>
              <ThemedText style={styles.inputLabel}>Day (1-31):</ThemedText>
              <TextInput
                style={styles.input}
                value={String(day)}
                onChangeText={text => setDay(Number(text))}
                keyboardType="numeric"
                maxLength={2}
              />
            </View>
            <View style={styles.inputGroup}>
              <ThemedText style={styles.inputLabel}>Month (1-12):</ThemedText>
              <TextInput
                style={styles.input}
                value={String(month)}
                onChangeText={text => setMonth(Number(text))}
                keyboardType="numeric"
                maxLength={2}
              />
            </View>
            <View style={styles.inputGroup}>
              <ThemedText style={styles.inputLabel}>Year:</ThemedText>
              <TextInput
                style={styles.input}
                value={String(year)}
                onChangeText={text => setYear(Number(text))}
                keyboardType="numeric"
                maxLength={4}
              />
            </View>
          </View>
          <TouchableOpacity style={styles.primaryButton} onPress={updateDate}>
            <ThemedText style={styles.buttonText}>Update Date</ThemedText>
          </TouchableOpacity>
        </View>

        {/* Stop Clock */}
        <View style={styles.subSection}>
          <ThemedText style={styles.sectionHeader}>Stop Clock</ThemedText>
          <ThemedText type="defaultSemiBold" style={styles.clockDisplay}>
            {time.toLocaleTimeString()}
          </ThemedText>
          <View style={styles.buttonRow}>
            <TouchableOpacity 
              style={[styles.actionButton, isClockRunning && styles.disabledButton]} 
              onPress={startClock} 
              disabled={isClockRunning}
            >
              <ThemedText style={styles.buttonText}>Start Clock</ThemedText>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[styles.actionButton, !isClockRunning && styles.disabledButton]} 
              onPress={stopClock} 
              disabled={!isClockRunning}
            >
              <ThemedText style={styles.buttonText}>Stop Clock</ThemedText>
            </TouchableOpacity>
          </View>
        </View>
      </ThemedView>

      {/* Fuel Price Section */}
      <ThemedView style={styles.sectionContainer}>
        <ThemedText type="subtitle">Fuel Price</ThemedText>
        <ThemedText style={styles.inputLabel}>Set Fuel Price (per liter):</ThemedText>
        <TextInput
          style={styles.input}
          value={fuelPrice}
          onChangeText={setFuelPrice}
          keyboardType="numeric"
          placeholder="Enter price"
          placeholderTextColor="#999"
        />
        {fuelPrice && (
          <ThemedText type="defaultSemiBold" style={styles.fuelPrice}>
            Current Fuel Price: ${parseFloat(fuelPrice).toFixed(2)}/L
          </ThemedText>
        )}
      </ThemedView>

      {/* Player Substitution Section */}
      <ThemedView style={styles.sectionContainer}>
        <ThemedText type="subtitle">Player Substitutions</ThemedText>
        
        <ThemedText style={styles.inputLabel}>Player In:</ThemedText>
        <TextInput
          style={styles.input}
          value={playerIn}
          onChangeText={setPlayerIn}
          keyboardType="numeric"
          placeholder="Enter player number"
          placeholderTextColor="#999"
        />
        
        <ThemedText style={styles.inputLabel}>Player Out:</ThemedText>
        <TextInput
          style={styles.input}
          value={playerOut}
          onChangeText={setPlayerOut}
          keyboardType="numeric"
          placeholder="Enter player number"
          placeholderTextColor="#999"
        />
        
        <View style={styles.buttonRow}>
          <TouchableOpacity style={styles.actionButton} onPress={addSubstitution}>
            <ThemedText style={styles.buttonText}>Add Substitution</ThemedText>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.actionButton, {backgroundColor: '#FF3B30'}]} onPress={clearSubstitutions}>
            <ThemedText style={styles.buttonText}>Clear All</ThemedText>
          </TouchableOpacity>
        </View>

        {substitutions.length > 0 && (
          <View style={styles.substitutionsList}>
            <ThemedText style={styles.subtitle}>Current Substitutions:</ThemedText>
            {substitutions.map((sub, index) => (
              <ThemedText key={index} style={styles.substitutionItem}>
                #{sub.in} IN → #{sub.out} OUT
              </ThemedText>
            ))}
          </View>
        )}
      </ThemedView>

      {/* Animation Display Section */}
      <ThemedView style={styles.sectionContainer}>
        <ThemedText type="subtitle">Animation Display</ThemedText>
        
        <Animated.View 
          style={[
            styles.animationBox,
            { 
              opacity: fadeAnim,
              transform: [
                { scale: getInterpolatedScale },
                { rotate: getInterpolatedRotation }
              ]
            }
          ]}
        >
          <ThemedText style={styles.animationText}>
            {currentAnimation ? `Playing: ${currentAnimation}` : 'Tap an animation below'}
          </ThemedText>
        </Animated.View>

        <View style={styles.animationGrid}>
          {[
            'fade', 'scale', 'rotate', 'bounce', 'slide',
            'flip', 'pulse', 'shake', 'zoom', 'wiggle'
          ].map((animation) => (
            <TouchableOpacity
              key={animation}
              style={styles.animationButton}
              onPress={() => playAnimation(animation)}
            >
              <ThemedText style={styles.animationButtonText}>
                {animation.charAt(0).toUpperCase() + animation.slice(1)}
              </ThemedText>
            </TouchableOpacity>
          ))}
        </View>
      </ThemedView>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  headerImage: {
    color: '#808080',
    bottom: -90,
    left: -35,
    position: 'absolute',
  },
  titleContainer: {
    flexDirection: 'column',
    gap: 8,
    marginBottom: 20,
    alignItems: 'center',
  },
  subtitleText: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
  },
  sectionContainer: {
    padding: 20,
    gap: 20,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: 12,
    backgroundColor: '#fafafa',
  },
  currentDateTime: {
    fontSize: 20,
    textAlign: 'center',
    marginBottom: 10,
    fontWeight: '600',
    color: '#007AFF',
  },
  subSection: {
    gap: 12,
    padding: 16,
    backgroundColor: 'white',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e8e8e8',
  },
  sectionHeader: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  inputRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  inputGroup: {
    flex: 1,
    gap: 4,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#555',
  },
  input: {
    borderWidth: 2,
    borderColor: '#e2e8f0',
    borderRadius: 10,
    padding: 14,
    fontSize: 16,
    backgroundColor: 'white',
    textAlign: 'center',
    fontWeight: '600',
    color: '#2d3748',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  primaryButton: {
    backgroundColor: '#007AFF',
    padding: 18,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 12,
    shadowColor: '#007AFF',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 4,
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  clockDisplay: {
    fontSize: 18,
    textAlign: 'center',
    marginBottom: 12,
    color: '#333',
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    gap: 12,
  },
  actionButton: {
    backgroundColor: '#007AFF',
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
    flex: 1,
    shadowColor: '#007AFF',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 3,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  disabledButton: {
    backgroundColor: '#ccc',
    opacity: 0.6,
  },
  fuelPrice: {
    fontSize: 16,
    textAlign: 'center',
    marginTop: 10,
    color: '#007AFF',
  },
  substitutionsList: {
    marginTop: 16,
    padding: 12,
    backgroundColor: '#f5f5f5',
    borderRadius: 8,
  },
  subtitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  substitutionItem: {
    fontSize: 14,
    marginVertical: 4,
    color: '#333',
  },
  animationBox: {
    height: 120,
    width: '100%',
    backgroundColor: '#007AFF',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 16,
    marginBottom: 24,
    shadowColor: '#007AFF',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  animationText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  animationGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 12,
  },
  animationButton: {
    backgroundColor: '#007AFF',
    padding: 16,
    borderRadius: 12,
    minWidth: '28%',
    alignItems: 'center',
    marginBottom: 12,
    shadowColor: '#007AFF',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 3,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  animationButtonText: {
    color: 'white',
    fontSize: 13,
    fontWeight: 'bold',
    textAlign: 'center',
  },
});
