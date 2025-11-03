import React, {useState} from 'react' 
import './Searchbar.css';
import { FaSearch } from 'react-icons/fa';
import {Button,TextField} from "@mui/material"
import { useSearchParams } from 'react-router-dom';


const Searchbar = ({filtrarProductos}) => {
const [searchText, setSearchText] = useState("");
const [searchParams, setSearchParams] = useSearchParams([])

const handleChange = () => { 
        const newParams = new URLSearchParams(searchParams);
        
         if (searchText.trim()) {
            newParams.set('search', searchText.trim()); // Agregar parámetro search
        } else {
            newParams.delete('search'); //Remover si está vacío
        }
        
        setSearchParams(newParams);
        filtrarProductos(searchText);
}

  return (
    <div className="searchbar">
      <div className='search-container'>
        <TextField value={searchText} onChange={(e) => setSearchText(e.target.value)} fullWidth variant='standard' placeholder="¿Qué estás buscando?" className="search-input"></TextField>
        <Button aria-label='Buscar' variant="outlined" onClick={() => handleChange()} className='search-button'>
          <FaSearch className='button-icon'/>
        </Button>
      </div>
    </div>
  )
}

export default Searchbar;