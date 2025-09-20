import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'

const RecipeCard = ({item, onPress}) => {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
        <Image source={{uri: item.imageUri}} />
        <View>
            <Text style={styles.textContainer}>
                {item.name}
            </Text>
        </View>
    </TouchableOpacity>
  )
}

export default RecipeCard

const styles = StyleSheet.create({
    card:{
        backgroundColor: "white",
        borderRadius: 10,
        overflow: "hidden",
        marginVertical: 8,
        marginHorizontal: 16,
        elevation: 4,
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.1,
        shadowRadius: 4,

    },
    image:{
        width: "100%",
        height: 180,

    },
    textContainer:{
        padding: 15,

    },
    name:{
        fontSize: 18,
        fontWeight: "bold",
        color: "#333",

    }
})