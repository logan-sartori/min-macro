import React, { useState } from "react";
import { useHistory } from "react-router-dom";
import { searchApi } from "../services/apiSearch";
import { useAuth } from "../services/authContext";

const Search = () => {
  const [query, setQuery] = useState();
  const { currentUser } = useAuth();
  const [foodList, setFoodList] = useState([]);
  let history = useHistory();

  const handleBack = () => {
    history.push("/home");
  };

  const handleSearch = () => {
    searchApi(query, currentUser.token).then((res) => setFoodList(res));
  };

  const handleChange = (e) => {
    setQuery(e.target.value);
  };

  const populateResultList = () => {
    return foodList.map((f) => {
      return (
        <div key={f.id} className="result">
          
          {f.brand ? `${f.brand} | ` : ""}
          {f.name}
        </div>
      );
    });
  };

  return (
    <div className="search-container fade">
      <div className="back-container">
        <div className="text-button" onClick={handleBack}>
          <i className="fas fa-arrow-left" />
        </div>
      </div>
      <div className="search-bar">
        <div className="text-container">type below to find food items</div>
        <div className="bar-container">
          <input type="text" placeholder="search..." onChange={handleChange} />
          <div className="text-button" onClick={handleSearch}>
            <i className="fas fa-search" />
          </div>
        </div>
      </div>
      <div className="results-container">{populateResultList()}</div>
    </div>
  );
};

export default Search;
