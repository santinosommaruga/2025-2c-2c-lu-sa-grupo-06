import React from 'react'
import './Searchbar.css';
import { FaSearch } from 'react-icons/fa';

const SearchBar = () => {
  return (
    <div className="searchbar">
        <div className='search-container'>
          <input type="text" className='search-input' placeholder="¿Qué estás buscando?" />
          <button className='search-button'>
            <FaSearch className='button-icon'/>
          </button>
        </div>
        
    </div>
  )
}

export default SearchBar;