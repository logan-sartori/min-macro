import React from 'react';

const SearchBar = () => {
    return (
        <div className="search-bar">
            <input type="text" placeholder="search database..." />
            <div className="button"><i className="fas fa-search"></i></div>
        </div>
    )
}

export default SearchBar;