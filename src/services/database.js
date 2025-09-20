import * as SQLite from "expo-sqlite"
const db = SQLite.openDatabaseSync('recipes.db')

export const initDatabase = () => {
    try {
        db.execSync(`
            CREATE TABLE IF NOT EXISTS recipes (
                id INTEGER PRIMARY KEY NOT NULL,
                name Text NOT NULL,
                imageUri TEXT NOT NULL, 
                instructions TEXT NOT NULL 
            )
            `)
            console.log("base de donnee et table 'recipes' initialisees avec succees")
        
    } catch (error) {
        console.error("Erreur lors de l'initialisation de la table 'recipes': ", error)
        throw error // Propage l'erreur
        

        
    }
}

// Ajout une nouvelle recette de maniere synchrone

export const addRecipe = (name, imageUri, ingredients, instructions) => {
    try {
        const result = db.runSync(
            `INSERT INTO recipes (name, imageUri, ingredients, instructions) VALUES (?, ?, ?, ?)`,
             name, 
             imageUri, 
             JSON.stringify(ingredients), // Convertir le tableau en JSON
             JSON.stringify(instructions) // Convertir le tableau en JSON
        )
        console.log("Recette ajoutee avec succes: ", result.lastInsertRowId)
        return result
        
    } catch (error) {
        console.error("Erreur lors de l'ajout de la recette: ", error)
        throw error // Propage l'erreur
    }

}

// Recupere toutes les recettes de maniere synchrone

export const fetchRecipes = () => {
    try {
        // Utilise getAllSync pour recuperer toutes les lignes correspondantes
         const allRows = db.getAllSync(`SELECT * FROM recipes`)
         // On transforme les donnees pour parser le JSON
         
        return allRows.map(item => ({
            ...item,
            ingredients: JSON.parse(item.ingredients),
            instructions: JSON.parse(item.instructions)
        }))
        
    } catch (error) {
        console.error("Erreur lors de la recuperation des recettes: ", error)
        throw error // Propage l'erreur
    }
}

// Recupere une seule recette par son ID

export const fetchRecipeById = (id) => {
    try {
        // Utilise getFirstSync pour recuperer la premiere ligne correspondante
        const row = db.getFirstSync(`SELECT * FROM recipes WHERE id = ?`, id)
        if (row) {
            return {
                ...row,
                ingredients: JSON.parse(row.ingredients),
                instructions: JSON.parse(row.instructions)
            }
        }
        return null // aucune recette trouvee
        
    } catch (error) {
        console.error("Erreur lors de la recuperation de la recette par ID: ", error)
        throw error // Propage l'erreur
        
    }
}

// supprime une recette par son ID

export const deleteRecipe = (id) => {
    try {
        
    } catch (error) {
        
    }
}