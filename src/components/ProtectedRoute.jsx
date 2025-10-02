import React from 'react'
import { Navigate } from 'react-router-dom'
import { useTrainer } from '../context/TrainerContext'

export default function ProtectedRoute({ children }) {
  const { state } = useTrainer()
  
  if (!state.trainerName) {
    return <Navigate to="/" replace />
  }
  
  return children
}