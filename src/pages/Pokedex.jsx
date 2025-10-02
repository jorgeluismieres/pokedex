import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import PokemonCard from '../components/PokemonCard'
import Pagination from '../components/Pagination'
import Header from '../components/Header'
import { useTrainer } from '../context/TrainerContext'

const PAGE_SIZE = 20

export default function Pokedex() {
  const [pokemons, setPokemons] = useState([])
  const [loading, setLoading] = useState(false)
  const [page, setPage] = useState(1)
  const [total, setTotal] = useState(0)
  const [search, setSearch] = useState('')
  const [types, setTypes] = useState([])
  const [selectedType, setSelectedType] = useState('')
  const navigate = useNavigate()
  const { state } = useTrainer()
  const detailsCache = React.useRef({})

  useEffect(() => {
    fetch('https://pokeapi.co/api/v2/type')
      .then(res => res.json())
      .then(data => {
        setTypes(data.results.map(t => t.name))
      })
  }, [])

  useEffect(() => {
    async function load() {
      setLoading(true)
      try {
        if (search) {
          const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${search.toLowerCase()}`)
          if (res.ok) {
            const data = await res.json()
            setPokemons([data])
            setTotal(1)
          } else {
            setPokemons([])
            setTotal(0)
          }
          setLoading(false)
          return
        }

        if (selectedType) {
          const res = await fetch(`https://pokeapi.co/api/v2/type/${selectedType}`)
          const data = await res.json()
          const list = data.pokemon.map(p => p.pokemon.name)
          setTotal(list.length)
          const start = (page - 1) * PAGE_SIZE
          const pageNames = list.slice(start, start + PAGE_SIZE)
          const details = await Promise.all(
            pageNames.map(async name => {
              if (detailsCache.current[name]) return detailsCache.current[name]
              const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`)
              const data = await res.json()
              detailsCache.current[name] = data
              return data
            })
          )
          setPokemons(details)
          setLoading(false)
          return
        }

        const offset = (page - 1) * PAGE_SIZE
        const res = await fetch(`https://pokeapi.co/api/v2/pokemon?limit=${PAGE_SIZE}&offset=${offset}`)
        const data = await res.json()
        setTotal(data.count)
        const names = data.results.map(r => r.name)
        const details = await Promise.all(
          names.map(async name => {
            if (detailsCache.current[name]) return detailsCache.current[name]
            const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`)
            const pokemonData = await res.json()
            detailsCache.current[name] = pokemonData
            return pokemonData
          })
        )
        setPokemons(details)
      } catch (err) {
        console.error(err)
        setPokemons([])
      } finally {
        setLoading(false)
      }
    }

    load()
  }, [page, search, selectedType])

  const handlePokemonClick = (pokemon) => {
    navigate(`/pokemon/${pokemon.id}`)
  }

  return (
    <div className="pokedex-page">
      <Header trainerName={state.trainerName} />
      
      <main className="container">
        <h1 className="pokedex-title">PokéDex</h1>
        
        <div className="search-section">
          <input
            type="text"
            placeholder="Buscar Pokémon"
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="search-input"
          />
          
          <select 
            value={selectedType} 
            onChange={e => { setSelectedType(e.target.value); setPage(1) }}
            className="type-filter"
          >
            <option value="">Todos los tipos</option>
            {types.map(t => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </div>

        {loading ? (
          <div className="loading">Cargando...</div>
        ) : (
          <div className="pokemon-grid">
            {pokemons.map(pokemon => (
              <PokemonCard 
                key={pokemon.id} 
                pokemon={pokemon} 
                onClick={() => handlePokemonClick(pokemon)}
              />
            ))}
          </div>
        )}

        {!loading && pokemons.length === 0 && (
          <div className="no-results">No se encontraron Pokémon</div>
        )}

        <Pagination 
          currentPage={page} 
          pageSize={PAGE_SIZE} 
          total={total} 
          onPageChange={setPage}
        />
      </main>
    </div>
  )
}