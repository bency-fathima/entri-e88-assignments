
import React from 'react'
import { NavLink } from 'react-router-dom'
import './Navbar.css'

export default function Navbar() {
  return (
    <nav className="navbar">
      <NavLink to="/" className={({ isActive }) => isActive ? "active" : ""}>
        Home
      </NavLink>

      <NavLink to="/recipes" className={({ isActive }) => isActive ? "active" : ""}>
        Recipes
      </NavLink>

      <NavLink to="/favourites" className={({ isActive }) => isActive ? "active" : ""}>
        Favourites
      </NavLink>
    </nav>
  )
}
