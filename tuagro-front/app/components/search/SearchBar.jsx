'use client'
import './searchbar.css'
import { useState } from "react"
import { SearchIcon, ArrowRightIcon } from "../ui/icons/LineIcons"

// Búsqueda en vivo por título, marca o categoría; el botón "Buscar" confirma con Enter o click.
const SearchBar = ({ onSearch, placeholder = 'Buscar producto o marca…' }) => {
  const [searchTerm, setSearchTerm] = useState('')

  const handleChange = (e) => {
    const value = e.target.value
    setSearchTerm(value)
    onSearch(value)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    onSearch(searchTerm)
  }

  return (
    <form className="searchBar" role="search" onSubmit={handleSubmit}>
      <label className="srOnly" htmlFor="product-search">Buscar productos</label>
      <SearchIcon size={22} />
      <input
        id="product-search"
        type="search"
        className="searchInput"
        placeholder={placeholder}
        value={searchTerm}
        onChange={handleChange}
        autoComplete="off"
      />
      <button type="submit" className="searchSubmit">
        <span>Buscar</span>
        <ArrowRightIcon size={18} />
      </button>
    </form>
  )
}

export default SearchBar
