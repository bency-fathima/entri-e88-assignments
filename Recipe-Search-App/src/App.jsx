import React, {useState} from 'react'
import { Routes, Route} from 'react-router-dom';
import Home from './Pages/Home'
import Favourites from './Pages/Favourites'
import Recipes from './Pages/Recipes'
import RecipeDetail from './Pages/RecipeDetail'
import Navbar from './components/Navbar'

export default function App() {
  const [favourites, setFavourites] = useState([])

  function addToFavourites(food) {
   setFavourites(prev => [...prev, food])
   console.log(favourites)
  }

  function removeFav(id) {
    setFavourites(favourites.filter(food => food.idMeal !== id))
  }
  return (
    <div>
  <Navbar/>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/favourites" element={<Favourites fav={favourites} rem={removeFav}/>}/>
        <Route path="/recipes" element={<Recipes  fav={favourites} fun={addToFavourites}/>}/>
        <Route path="/recipeDetail/:id" element={<RecipeDetail/>}/>
      </Routes>

    </div>
  )
}
