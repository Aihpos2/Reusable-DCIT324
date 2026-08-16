import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';

export default function WorkoutDetailsScreen({ route }) {
  const { workout } = route.params;

  const [completed, setCompleted] = useState(false);

  const toggleWorkoutStatus = () => {
    setCompleted(!completed);
  };

  return (
    <ScrollView style={styles.container}>
      <Image
        source={{ uri: workout.image }}
        style={styles.image}
      />

      <View style={styles.content}>
        <Text style={styles.title}>
          {workout.title}
        </Text>

        <Text style={styles.description}>
          Get ready for this workout session. Follow the
          exercises carefully and work at a comfortable pace.
          Stay consistent and enjoy your workout.
        </Text>

        <View style={styles.infoRow}>
          <View style={styles.infoBox}>
            <Text style={styles.infoLabel}>
              Duration
            </Text>

            <Text style={styles.infoValue}>
              {workout.duration}
            </Text>
          </View>

          <View style={styles.infoBox}>
            <Text style={styles.infoLabel}>
              Calories
            </Text>

            <Text style={styles.infoValue}>
              {workout.calories}
            </Text>
          </View>
        </View>

        <TouchableOpacity
          style={[
            styles.button,
            completed && styles.completedButton,
          ]}
          onPress={toggleWorkoutStatus}
        >
          <Text style={styles.buttonText}>
            {completed ? 'Completed' : 'Start Workout'}
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F6F8',
  },

  image: {
    width: '100%',
    height: 280,
  },

  content: {
    padding: 20,
  },

  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#222222',
    marginBottom: 12,
  },

  description: {
    fontSize: 16,
    color: '#666666',
    lineHeight: 24,
    marginBottom: 25,
  },

  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 30,
  },

  infoBox: {
    width: '47%',
    backgroundColor: '#FFFFFF',
    padding: 18,
    borderRadius: 12,
    elevation: 2,
  },

  infoLabel: {
    fontSize: 14,
    color: '#777777',
    marginBottom: 6,
  },

  infoValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#222222',
  },

  button: {
    backgroundColor: '#4A90E2',
    paddingVertical: 17,
    borderRadius: 12,
    alignItems: 'center',
  },

  completedButton: {
    backgroundColor: '#27AE60',
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: 'bold',
  },
});