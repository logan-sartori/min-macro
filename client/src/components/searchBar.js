import React from "react";

const SearchBar = ({ search }) => {
  return (
    <div className="search-bar">
      <input type="text" placeholder="search database..." />
      <div className="button" onClick={search}>
        <i className="fas fa-search"></i>
      </div>
    </div>
  );
};

export default SearchBar;
