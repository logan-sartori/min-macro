import React from 'react';

const SearchBar = () => {
    return (
        <div className="search-bar">
            <input type="text" placeholder="search database..." />
            <span className="button">search</span>
        </div>
    )
}

export default SearchBar;