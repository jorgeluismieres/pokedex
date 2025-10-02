import React from 'react'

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

export default function PokemonCard({ pokemon, onClick }) {
  const mainType = pokemon.types[0]?.type.name || 'normal'
  const cardStyle = {
    background: `linear-gradient(135deg, ${typeColors[mainType]}20, ${typeColors[mainType]}40)`
  }
  
  return (
    <div className="pokemon-card" onClick={onClick} style={cardStyle}>
      <div className="pokemon-number">#{String(pokemon.id).padStart(3, '0')}</div>
      
      <div className="pokemon-image-container">
        <img 
          src={pokemon.sprites.front_default || pokemon.sprites.front_shiny} 
          alt={pokemon.name}
          className="pokemon-image"
          loading="lazy"
        />
      </div>
      
      <div className="pokemon-info">
        <h3 className="pokemon-name">{pokemon.name}</h3>
        <div className="pokemon-types">
          {pokemon.types.map(typeInfo => (
            <span 
              key={typeInfo.type.name} 
              className="type-badge"
              style={{ backgroundColor: typeColors[typeInfo.type.name] || typeColors.normal }}
            >
              {typeInfo.type.name}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}