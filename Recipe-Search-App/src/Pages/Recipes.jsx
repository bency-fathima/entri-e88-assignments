// export default function Recipe() {
//     return (
//         <div>
//             <h2>Recipes</h2>
//         </div>
//     )
// }

// import React, {useState} from 'react'
// import useRecipes from '../Hooks/useRecipes'

// export default function Recipes() {
//     const [query, setQuery] = useState("")
//     const [term, setTerm] = useState("")

//     const { data, loading, error} = useRecipes(term)

//     function handleSubmit(e) {
//         e.preventDefault()

//         setTerm(query)
//     }
//   return (
//     <div>
//       <form onSubmit={handleSubmit}>
//         <input type="text" value={query} onChange={(e) => {setQuery(e.target.value)}}></input>
//       <button type="submit">Search</button>
//       <h2>{query}</h2>
//       </form>
      
//        {loading && <h2>Loading Recipes...</h2>}

//          {error && <h2>{error}</h2>}

//     {data?.meals?.length > 0 && (
//       <div>
//         {data.meals.map((food) => (
//               <div key={food.idMeal}>
//                 <img src={food.strMealThumb} alt={food.strMeal}/>
//                 <h4>{food.strMeal}</h4>
//                 <p>{food.strCategory}</p>
//                 <p>{food.strArea}</p>
//               </div>
//             ))}

//       </div>
//     )}
         

//           {data && data.meals === null && (
//             <h2>No recipes found</h2>
//           )}
//     </div>
//   )
// }

import React, { useState } from 'react'
import useRecipes from '../Hooks/useRecipes'
import './Recipes.css'
import { useNavigate } from 'react-router-dom'

export default function Recipes({fav, fun}) {
    const [query, setQuery] = useState("")
    const [term, setTerm] = useState("")
    const navigate = useNavigate()

    const { data, loading, error } = useRecipes(term)

    function handleSubmit(e) {
        e.preventDefault()
        setTerm(query.trim())
    }

    return (
        <div className="recipes-page">

            <section className="recipes-hero">
                <p className="eyebrow">DISCOVER YOUR NEXT MEAL</p>
                <h1>Find Your Perfect Recipe</h1>
                <p className="hero-description">
                    Explore delicious recipes and discover something
                    wonderful to cook today.
                </p>

                <form className="search-form" onSubmit={handleSubmit}>
                    <input
                        type="text"
                        placeholder="Search recipes... e.g. Chicken, Pasta"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                    />
                    <button type="submit">Search</button>
                </form>
            </section>

            {loading && (
                <div className="loading">
                    <div className="spinner"></div>
                    <p>Finding delicious recipes...</p>
                </div>
            )}

            {error && <p className="error-message">{error}</p>}

            {data?.meals?.length > 0 && (
                <section className="results-section">
                    <h2>Recipes for "{term}"</h2>

                    <div className="recipe-grid">
                        {data.meals.map((food) => (
                            <div className="recipe-card" key={food.idMeal} >
                                <img
                                onClick={() => {navigate(`/recipedetail/${food.idMeal}`)}}
                                    src={food.strMealThumb}
                                    alt={food.strMeal}
                                    className="recipe-image"
                                />

                                <div className="recipe-info">
                                    <h3>{food.strMeal}</h3>
                                    <div className="recipe-meta">
                                        <span>{food.strCategory}</span>
                                        <span>{food.strArea}</span>
                                    </div>

                                    <button className="add-fav-btn" onClick={() => fun(food)}>Save to Favourites</button>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            )}

            {data?.meals === null && (
                <h2 className="no-results">No recipes found. Try another search!</h2>
            )}

        </div>
    )
}
