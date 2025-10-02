import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useTrainer } from '../context/TrainerContext'

export default function Home() {
  const [name, setName] = useState('')
  const { dispatch } = useTrainer()
  const navigate = useNavigate()

  function handleSubmit(e) {
    e.preventDefault()
    if (!name.trim()) return
    dispatch({ type: 'SET_TRAINER', payload: name.trim() })
    navigate('/pokedex')
  }

  return (
    <main className="container">
      <h1>Bienvenido, entrenador</h1>
      <form onSubmit={handleSubmit} className="form">
        <input
          value={name}
          onChange={e => setName(e.target.value)}
          placeholder="Ingresa tu nombre"
          className="input"
        />
        <button className="btn">Entrar</button>
      </form>
    </main>
  )
}