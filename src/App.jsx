import { Routes, Route } from "react-router-dom"
import Home from "./pages/Home"
import Pokedex from "./pages/Pokedex"
import PokemonDetail from "./pages/PokemonDetail"
import ProtectedRoute from "./components/ProtectedRoute"
import "./App.css"

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/pokedex" element={
        <ProtectedRoute>
          <Pokedex />
        </ProtectedRoute>
      } />
      <Route path="/pokemon/:id" element={
        <ProtectedRoute>
          <PokemonDetail />
        </ProtectedRoute>
      } />
    </Routes>
  )
}