import { Alert, StyleSheet, ScrollView, Text, View, Image, ActivityIndicator } from 'react-native'
import React, { useState, useEffect } from 'react'
import { fetchRecipeById, deleteRecipe } from '../services/database';
import CustomButton from '../components/CustomButton';
import { useNavigation } from '@react-navigation/native';

const RecipeDetailScreen = ({route, navigation}) => {
  

  const { recipeId } = route.params; // recupere l'ID passe en parametre
  const [recipe, setRecipe] = useState(null);
  const navigation = useNavigation()

  // Charge les donnees de la recette au chargement de l'ecran
  useEffect(() => {
    try {
      const loadedRecipes = fetchRecipeById(recipeId)
      if (loadedRecipes) {
        setRecipe(loadedRecipes)
        navigation.setOptions({ title: loadedRecipes.name })
      }
      else {
        Alert.alert('Erreur', 'Recette non trouvee')
        navigation.goBack()
      }
      
    } catch (error) {
      console.error(error)
      Alert.alert('Erreur', 'Impossible de charger la recette')
      
    }
    return () => {
      
    };
  }, [recipeId, navigation]);
  return (
    <View>
      <Text>RecipeDetailScreen</Text>
    </View>
  )
}

export default RecipeDetailScreen

const styles = StyleSheet.create({})