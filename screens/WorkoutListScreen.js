import React from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
} from 'react-native';

import WorkoutCard from '../components/WorkoutCard';

const workouts = [
  {
    id: '1',
    title: 'Full Body Workout',
    duration: '30 min',
    calories: 300,
    image:
      'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: '2',
    title: 'Upper Body Strength',
    duration: '25 min',
    calories: 250,
    image:
      'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: '3',
    title: 'Lower Body Workout',
    duration: '35 min',
    calories: 350,
    image:
      'https://images.unsplash.com/photo-1434608519344-49d77a699ded?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: '4',
    title: 'Morning Yoga',
    duration: '20 min',
    calories: 150,
    image:
      'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: '5',
    title: 'Core Workout',
    duration: '15 min',
    calories: 180,
    image:
      'https://images.unsplash.com/photo-1598971639058-fab3c3109a00?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: '6',
    title: 'Cardio Blast',
    duration: '40 min',
    calories: 420,
    image:
      'https://images.unsplash.com/photo-1538805060514-97d9cc17730c?auto=format&fit=crop&w=800&q=80',
  },
];

export default function WorkoutListScreen({ navigation }) {
  const openWorkoutDetails = (workout) => {
    navigation.navigate('Workout Details', {
      workout: workout,
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>
        Choose Your Workout
      </Text>

      <Text style={styles.subtitle}>
        Find a workout that works for you
      </Text>

      <FlatList
        data={workouts}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <WorkoutCard
            image={item.image}
            title={item.title}
            duration={item.duration}
            calories={item.calories}
            onPress={() => openWorkoutDetails(item)}
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F6F8',
  },

  heading: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#222222',
    marginTop: 20,
    marginHorizontal: 16,
  },

  subtitle: {
    fontSize: 15,
    color: '#777777',
    marginTop: 5,
    marginBottom: 10,
    marginHorizontal: 16,
  },

  list: {
    padding: 16,
    paddingTop: 5,
  },
});