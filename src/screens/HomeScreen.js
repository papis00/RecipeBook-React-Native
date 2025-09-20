import { Alert, FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useCallback, useState } from 'react'
import { useFocusEffect } from '@react-navigation/native';
import { fetchRecipes } from '../services/database';
import { Ionicons } from '@expo/vector-icons';
import RecipeCard from '../components/RecipeCard';

const HomeScreen = ({navigation}) => {
    const [recipes, setRecipes] = useState([]);

    useFocusEffect(
        useCallback(() => {
            const loadRecipes = async () => {
                try {
                    const loadedRecipes = await fetchRecipes()
                    setRecipes(loadedRecipes)
                } catch (error) {
                    console.log("Erreur lors de chargement des recettes: ", error)
                    Alert.alert('Erreur', 'Impossible de charger les recettes')
                }
            }
            loadRecipes()
            return () => {}
        }, [])
    )

    React.useLayoutEffect(() => {
        navigation.setOptions({
            headerRight: () => (
                <TouchableOpacity
                    onPress={() => navigation.navigate("AddRecipe")}
                    style={{marginRight: 15}}
                >
                    <Ionicons name='add-circle' size={32} color={"#007Aff"} />
                </TouchableOpacity>
            )

        })

    }, [navigation])

    const renderRecipeCard = ({item}) => {
        return <RecipeCard item={item} onPress={() => navigation.navigate('RecipeDetail', {recipeId: item.id})} />
    }
    
  return (
    <View style={styles.container}>
        {
            recipes?.length === 0 ? (
                <View style={styles.emptyContainer}>
                    <Text style={styles.emptyText}>Aucune recette trouvee</Text>
                    <Text style={styles.emptySubText}>Cliquer sur '+' pour en ajouter une !</Text>
                </View>
            ):
            <FlatList
                data={recipes}
                renderItem={renderRecipeCard}
                keyExtractor={(item) => item.id.toString()}
                contentContainerStyle = {styles.list}
            />
        }
    </View>
  )
}

export default HomeScreen

const styles = StyleSheet.create({
    container:{
        flex:1,
        backgroundColor: "#f8f8f8"

    },
    list:{
        paddingVertical:8
    },
    emptyContainer:{
        flex:1,
        justifyContent: "center",
        alignItems: 'center',
        padding: 20
    },
    emptyText:{
        fontSize:18,
        fontWeight: 'bold',
        color: "#555"
    },
    emptySubText:{
        fontSize:18,
        fontWeight: 'bold',
        color: "#aaa",
        marginTop:8
    }
})