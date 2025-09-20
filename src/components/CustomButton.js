import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'

const CustomButton = ({ title, onPress, style, textStyle, variant="primary" }) => {
  return (
    <TouchableOpacity
        activeOpacity={0.7}
        onPress={onPress}
        style={[styles.button, styles[variant], style]}
    >
        <Text style={[styles.text, styles[`${variant}Text`], textStyle]}>{title}</Text>
    </TouchableOpacity>
  
  )
}

export default CustomButton

const styles = StyleSheet.create({
    button:{
        paddingVertical: 14,
        paddingHorizontal: 20,
        borderRadius: 25,
        alignItems: "center",
        justifyContent: "center",
        marginVertical: 10,
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 2.64,
        elevation: 4,
    },
    text:{
        fontSize: 16,
        fontWeight: "bold",
        color: "#fff",
    },
    primary:{
        backgroundColor: "#007AFF"
    },
    primaryText:{
        color: "#fff"
    },
    destructive:{
        backgroundColor: "#FF3B30"
    },
})