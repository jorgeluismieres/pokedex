import React, { createContext, useContext, useReducer } from 'react'

const TrainerContext = createContext()

const initialState = {
  trainerName: '',
}

function reducer(state, action) {
  switch (action.type) {
    case 'SET_TRAINER':
      return { ...state, trainerName: action.payload }
    case 'LOGOUT':
      return { ...state, trainerName: '' }
    default:
      return state
  }
}

export function TrainerProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState)
  return (
    <TrainerContext.Provider value={{ state, dispatch }}>
      {children}
    </TrainerContext.Provider>
  )
}

export const useTrainer = () => useContext(TrainerContext)