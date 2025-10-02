import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import Header from '../components/Header'
import { useTrainer } from '../context/TrainerContext'

const typeColors = {
  normal: '#A8A878',
  fighting: '#C03028',
  flying: '#A890F0',
  poison: '#A040A0',
  ground: '#E0C068',
  rock: '#B8A038',
  bug: '#A8B820',
  ghost: '#705898',
  steel: '#B8B8D0',
  fire: '#F08030',
  water: '#6890F0',
  grass: '#78C850',
  electric: '#F8D030',
  psychic: '#F85888',
  ice: '#98D8D8',
  dragon: '#7038F8',
  dark: '#705848',
  fairy: '#EE99AC'
}

const statNames = {
  'hp': 'HP',
  'attack': 'Attack',
  'defense': 'Defense',
  'special-attack': 'Special Attack',
  'special-defense': 'Special Defense',
  'speed': 'Speed'
}

export default function PokemonDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { state } = useTrainer()
  const [pokemon, setPokemon] = useState(null)
  const [species, setSpecies] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchPokemonData = async () => {
      try {
        setLoading(true)
        setError(null)
        
        // Fetch basic pokemon data
        const pokemonRes = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`)
        if (!pokemonRes.ok) throw new Error('Pokémon no encontrado')
        const pokemonData = await pokemonRes.json()
        setPokemon(pokemonData)
        
        // Fetch species data for additional info
        const speciesRes = await fetch(pokemonData.species.url)
        if (speciesRes.ok) {
          const speciesData = await speciesRes.json()
          setSpecies(speciesData)
        }
      } catch (err) {
        setError(err.message)
        console.error('Error fetching Pokemon:', err)
      } finally {
        setLoading(false)
      }
    }

    if (id) {
      fetchPokemonData()
    }
  }, [id])

  if (loading) {
    return (
      <div className="pokemon-detail-page">
        <Header trainerName={state.trainerName} />
        <div className="loading-detail">Cargando detalles del Pokémon...</div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="pokemon-detail-page">
        <Header trainerName={state.trainerName} />
        <div className="error-detail">
          <h2>Error: {error}</h2>
          <button onClick={() => navigate('/pokedex')} className="back-btn">
            Volver al Pokédex
          </button>
        </div>
      </div>
    )
  }

  if (!pokemon) return null

  const mainType = pokemon.types[0]?.type.name || 'normal'
  const movesByLevel = pokemon.moves
    .flatMap(m => m.version_group_details.map(v => ({ 
      move: m.move.name, 
      method: v.move_learn_method.name, 
      level: v.level_learned_at 
    })))
    .filter(x => x.method === 'level-up' && x.level > 0)
    .sort((a, b) => a.level - b.level)
    .slice(0, 10) // Show first 10 moves

  return (
    <div className="pokemon-detail-page">
      <Header trainerName={state.trainerName} />
      
      <main className="container">
        <button onClick={() => navigate('/pokedex')} className="back-btn">
          ← Volver al Pokédex
        </button>
        
        <div className="pokemon-detail-card" style={{
          background: `linear-gradient(135deg, ${typeColors[mainType]}20, ${typeColors[mainType]}40)`
        }}>
          <div className="pokemon-detail-header">
            <div className="pokemon-detail-image">
              <img 
                src={pokemon.sprites.front_default || pokemon.sprites.front_shiny} 
                alt={pokemon.name}
                className="detail-image"
              />
            </div>
            
            <div className="pokemon-detail-info">
              <h1 className="pokemon-detail-name">
                {pokemon.name} — #{String(pokemon.id).padStart(3, '0')}
              </h1>
              
              <div className="pokemon-basic-info">
                <span className="pokemon-stat">Altura: {pokemon.height / 10} m</span>
                <span className="pokemon-stat">Peso: {pokemon.weight / 10} kg</span>
              </div>
              
              <div className="pokemon-types-detail">
                {pokemon.types.map(typeInfo => (
                  <span 
                    key={typeInfo.type.name} 
                    className="type-badge-large"
                    style={{ backgroundColor: typeColors[typeInfo.type.name] || typeColors.normal }}
                  >
                    {typeInfo.type.name}
                  </span>
                ))}
              </div>
            </div>
          </div>
          
          <div className="pokemon-detail-content">
            <div className="stats-section">
              <h2>Estadísticas base</h2>
              <div className="stats-list">
                {pokemon.stats.map(stat => {
                  const percentage = Math.min((stat.base_stat / 255) * 100, 100)
                  return (
                    <div key={stat.stat.name} className="stat-item">
                      <div className="stat-info">
                        <span className="stat-name">{statNames[stat.stat.name] || stat.stat.name}:</span>
                        <span className="stat-value">{stat.base_stat}</span>
                      </div>
                      <div className="stat-bar">
                        <div 
                          className="stat-fill"
                          style={{ 
                            width: `${percentage}%`,
                            backgroundColor: typeColors[mainType]
                          }}
                        />
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
            
            {movesByLevel.length > 0 && (
              <div className="moves-section">
                <h2>Movimientos (aprendidos por nivel)</h2>
                <div className="moves-list">
                  {movesByLevel.map((move, index) => (
                    <div key={index} className="move-item">
                      <span className="move-level">Nivel {move.level}</span>
                      <span className="move-name">{move.move.replace('-', ' ')}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}