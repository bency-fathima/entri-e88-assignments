import { useNavigate } from "react-router-dom"

export default function Favourites({ fav, rem }) {
  const navigate = useNavigate()
  return (
    <div>

      {fav.map((food) => (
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
          </div>
         <button className="remove-fav-btn" onClick={() => {rem(food.idMeal)}}>Remove</button>
        </div>


      ))

      }

      {fav.length === 0 && <h2>No favourite recipes saved yet!</h2>}

    </div>


  )
}


