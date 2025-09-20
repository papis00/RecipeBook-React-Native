import { Alert, Image, KeyboardAvoidingView, ScrollView, StyleSheet, Text, TextInput, View, Platform, TouchableOpacity } from 'react-native'
import React, { use, useState, useCallback } from 'react'
import * as ImagePicker from 'expo-image-picker'
import CustomButton from '../components/CustomButton'
import { addRecipe } from '../services/database'
import { useNavigation } from '@react-navigation/native'

const AddRecipeScreen = () => {
  const navigation = useNavigation()
  const [name, setName] = useState("")
  const [imageUri, setImageUri] = useState(null)
  const [ingredients, setIngredients] = useState("")
  const [instructions, setInstructions] = useState("")

  const handleSave = useCallback(async () => {
    // Validation des champs
    if (!name.trim() || !imageUri || !ingredients.trim() || !instructions.trim()) {
      Alert.alert("Validation", "Tous les champs sont requis.")
      return
    }
    // Preaparation des donnees: transformer les chaines de caracteres en tableaux
    const ingredientsArray = ingredients.split('\n').filter(line => line.trim() !== "")
    const instructionsArray = instructions.split('\n').filter(line => line.trim() !== "")

    try {
      addRecipe(name, imageUri, ingredientsArray, instructionsArray)
      Alert.alert("Succes", "Recette ajoutee avec succes!")
      navigation.goBack()
    } catch (error) {
      console.error("Erreur lors de l'ajout de la recette: ", error)
      Alert.alert("Erreur", "Une erreur est survenue lors de l'ajout de la recette.")
    }

  }, [name, imageUri, ingredients, instructions, navigation])

  const handlePickImage = async () => {
    const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync()

    if (permissionResult.granted === false) {
      Alert.alert("Permission refusée", "Vous avez besoin de donner la permission d'acceder aux photos pour ajouter une image.")
      return
    }

    const pickerResult = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4,3],
      quality: 1,
    })

    if (!pickerResult.canceled) {
      setImageUri(pickerResult.assets[0].uri)
    }
  }

  return (
    <KeyboardAvoidingView 
    style={styles.KeyboardAvoidingContainer} 
    behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView style={styles.container}
       contentContainerStyle={styles.scrollContentContainer}
      >
        <Text style={styles.label}>Nom de la recette</Text>
        <TextInput
          style={styles.input}
          value={name}
          onChangeText={setName}
          placeholder='Ex: Tarte aux pommes'
         />
        <Text style={styles.label}>Photo</Text>
        <TouchableOpacity
         style={styles.imagePicker}
          onPress={handlePickImage}
         >
          {imageUri ? (
            <Image source={{uri: imageUri}} style={styles.image} />
          ) : (
            <Text style={styles.imagePickerText}>Cliquer pour choisir une image</Text>
          )}
        </TouchableOpacity>
        <Text style={styles.label}>Ingredients</Text>
        <TextInput
          style={[styles.input, styles.multilineInput]}
          value={ingredients}
          onChangeText={setIngredients}
          placeholder='Un ingredient par ligne'
         />
         <Text style={styles.label}>Instructions</Text>
        <TextInput
          style={[styles.input, styles.multilineInput]}
          value={instructions}
          onChangeText={setInstructions}
          placeholder='Ecrire les instructions ici...'
         />
         <CustomButton title="Enregistrer la recette" onPress={handleSave} />
      </ScrollView>
      <Text>AddRecipeScreen</Text>
    </KeyboardAvoidingView>
  )
}

export default AddRecipeScreen

const styles = StyleSheet.create({
  KeyboardAvoidingContainer:{
    flex: 1,
  },
  container:{
    flex: 1,
    padding: 20,
    backgroundColor: "#fff",
  },
  scrollContentContainer:{
    paddingBottom: 20,
  },
  input:{
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    paddingHorizontal: 15,
    paddingVertical: 12,
    fontSize: 16,
  },
  multilineInput:{
    height: 100,
    textAlignVertical: "top", // Pour android
  },
  imagePicker:{
    height: 150,
    width: "100%",
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
  },
  imagePickerText:{
    color: "#999"
  },
  image: {
    height: "100%",
    width: "100%",
    borderRadius: 8,
  }
})