


import React from 'react'
import { useNavigate } from 'react-router-dom'
import './Home.css'

export default function Home() {
    const navigate = useNavigate()

    return (
        <div className="home-container">
            <div className="home-content">
                <p className="home-tagline">YOUR RECIPE COMPANION</p>

                <h1>
                    Discover Your Next <span>Favourite</span> Meal
                </h1>

                <p className="home-description">
                    Find delicious recipes, explore new dishes,
                    and save your favourites all in one place.
                </p>

                <button
                    className="explore-btn"
                    onClick={() => navigate('/recipes')}
                >
                    Explore Recipes →
                </button>
            </div>
        </div>
    )
}
