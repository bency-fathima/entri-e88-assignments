import React, {useState, useEffect} from 'react'
import {useParams} from 'react-router-dom'
import api from '../API/ApiInstance'
import './RecipeDetail.css'

export default function RecipeDetail() {

    const {id} = useParams()
    const [recipe, setRecipe] = useState(null)

    useEffect(() => {
        async function fetchRecipe() {
        try {
            const response = await api.get(`/lookup.php?i=${id}`)
            setRecipe(response.data.meals[0])
        } catch(err) {
         console.log(err.message)
        }
        }
        fetchRecipe()

       
    }, [id])
 if (!recipe) {
            return <h2  className="detail-message" >Loading recipe...</h2>
        }


  return (
      <div className="recipe-detail">

        <div className="recipe-header">
            <img
                src={recipe.strMealThumb}
                alt={recipe.strMeal}
                className="detail-image"
            />

            <div>
                <h2 className="recipe-title">
                    {recipe.strMeal}
                </h2>

                <div className="recipe-meta">
                    <span>{recipe.strCategory}</span>
                    <span>{recipe.strArea}</span>
                </div>
            </div>
        </div>

        <section className="ingredients-section">
            <h3>Ingredients</h3>

            <ul className="ingredients-list">
                {Array.from({ length: 20 }, (_, index) => {
                    const ingredient = recipe[`strIngredient${index + 1}`]
                    const measure = recipe[`strMeasure${index + 1}`]

                    if (!ingredient?.trim()) return null

                    return (
                        <li key={index}>
                            {ingredient} - {measure}
                        </li>
                    )
                })}
            </ul>
        </section>

        <section className="instructions-section">
            <h3>Cooking Instructions</h3>
            <p className="instructions-text">
                {recipe.strInstructions}
            </p>
        </section>

    </div>
  )
}
