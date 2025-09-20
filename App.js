import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { StatusBar } from 'expo-status-bar';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import HomeScreen from './src/screens/HomeScreen';
import AddRecipeScreen from './src/screens/AddRecipeScreen';
import RecipeDetailScreen from './src/screens/RecipeDetailScreen';
import { useState, useEffect } from 'react';
import { initDatabase } from './src/services/database';

const Stack = createStackNavigator()

export default function App() {

  const [dbInitialized, setDbInitialized] = useState(false);

  useEffect(() => {
    try {
      initDatabase
      setDbInitialized(true);

    } catch (error) {
      console.error("Erreur lors de l'initialisation de la base de donnees: ", error)
      
    }

  }, []);

  if (!dbInitialized) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size={'large'} color="#0000ff" />
      </View>
    )
  }

  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName='Home'>
        <Stack.Screen name='Home' component={HomeScreen} options={{title: 'Mes Recettes'}} />
        <Stack.Screen name='AddRecipe' component={AddRecipeScreen} options={{title: 'Ajouter une Recette'}} />
        <Stack.Screen name='RecipeDetail' component={RecipeDetailScreen} options={{title: 'Detail de la Recette'}} />
      </Stack.Navigator>
    </NavigationContainer>


  );
}

const styles = StyleSheet.create({
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
