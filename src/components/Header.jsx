import React from 'react'
import { useTrainer } from '../context/TrainerContext'

export default function Header({ trainerName }) {
  const { dispatch } = useTrainer()
  
  const handleLogout = () => {
    dispatch({ type: 'LOGOUT' })
  }
  
  return (
    <header className="header">
      <div className="header-content">
        <h1 className="header-title">PokéDex</h1>
        <div className="header-trainer">
          <span className="trainer-welcome">Bienvenido, {trainerName}</span>
          <button onClick={handleLogout} className="logout-btn">Cerrar sesión</button>
        </div>
      </div>
    </header>
  )
}