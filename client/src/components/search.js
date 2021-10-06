import React from "react";
import { useHistory } from "react-router-dom";

const Search = () => {

  let history = useHistory();

  const handleBack = () => {
    history.push("/home");
  }

  const handleSearch = () => {
    
  }

  return (
    <div className="search-container fade">
      <div className="back-container">
        <div className="text-button" onClick={handleBack}>
          <i className="fas fa-arrow-left" />
        </div>
      </div>
      <div className="search-bar">
        <div className="text-container">
          type below to find food items
        </div>
        <div className="bar-container">
          <input type="text" placeholder="search..." />
          <div className="text-button">
            <i className="fas fa-search" />
          </div>
        </div>
      </div>
      <div className="results-container"></div>
    </div>
  );
};

export default Search;
