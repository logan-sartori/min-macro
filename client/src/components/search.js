import React, { useState } from "react";
import { useHistory } from "react-router-dom";
import {
  searchApi,
  brandNutrients,
  commNutrients,
} from "../services/apiSearch";
import { useAuth } from "../services/authContext";

const Search = () => {
  const [query, setQuery] = useState();
  const { currentUser } = useAuth();
  const [foodList, setFoodList] = useState();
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

  const handleResult = async (e) => {
    let { id, name, brand } = e;
    const nutrients = brand
      ? await brandNutrients(id, currentUser.token)
      : await commNutrients(name, currentUser.token);
    console.log(nutrients);
  };

  const populateResultList = () => {
    return foodList.map((f) => {
      return (
        <div
          key={f.id}
          name={f.id}
          className="result"
          onClick={() =>
            handleResult({ id: f.id, name: f.name, brand: f.brand })
          }
        >
          <span className="brand">{f.brand ? `${f.brand}: ` : ""}</span>
          {f.name.length > 50 ? `${f.name.substring(0, 50)} ...` : f.name}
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
      {foodList ? (
        <div className="results-container fade">{populateResultList()}</div>
      ) : (
        <div></div>
      )}
    </div>
  );
};

export default Search;
