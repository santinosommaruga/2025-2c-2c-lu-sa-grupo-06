import React, {useState} from 'react' 
import './Searchbar.css';
import { FaSearch } from 'react-icons/fa';
import {Button,TextField} from "@mui/material"


const Searchbar = ({filtrarProductos}) => {
const [searchText, setSearchText] = useState("");

  return (
    <div className="searchbar">
      <div className='search-container'>
        <TextField value={searchText} onChange={(e) => setSearchText(e.target.value)} fullWidth variant='standard' placeholder="¿Qué estás buscando?" className="search-input"></TextField>
        <Button aria-label='Buscar' variant="outlined" onClick={() => filtrarProductos(searchText)} className='search-button'>
          <FaSearch className='button-icon'/>
        </Button>
      </div>
    </div>
  )
}

export default Searchbar;