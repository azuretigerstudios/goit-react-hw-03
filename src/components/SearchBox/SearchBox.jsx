// SearchBox.jsx
import React from 'react';
//import styles from './SearchBox.module.css'; // Eğer CSS kullanacaksan

const SearchBox = ({ filteredName, setFilteredName }) => {
  
  const handleChange = (e) => {
    setFilteredName(e.target.value);
  };

  return (
    <div>
      <input
        type="text"
        placeholder="Ara..."
        value={filteredName}
        onChange={handleChange}
      />
    </div>
  );
};

export default SearchBox;