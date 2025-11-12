import React, {useState} from 'react' 
import './Searchbar.css';
import { FaSearch } from 'react-icons/fa';
import {Button,TextField} from "@mui/material"
import { useSearchParams, useNavigate, useLocation } from 'react-router-dom';

const Searchbar = () => {
    const [searchText, setSearchText] = useState("");
    const navigate = useNavigate();
    const location = useLocation();
    const [searchParams] = useSearchParams(); // Hook para leer la URL

    const handleChange = () => {
        const trimmedText = searchText.trim();
        const newParams = new URLSearchParams(searchParams);

        if (trimmedText) {
            newParams.set('search', trimmedText); 
        } else {
            newParams.delete('search'); 
        }

        const newQueryString = newParams.toString();
        const targetPath = '/busqueda-productos';

        if (location.pathname === targetPath) {
            navigate({ search: newQueryString });
        } else {
            navigate(`${targetPath}?${newQueryString}`);
        }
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