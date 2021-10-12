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
  const [nutrients, setNutrients] = useState();
  const [view, setView] = useState("search");
  let history = useHistory();

  const handleBack = () => {
    history.push("/home");
  };

  const handleSearch = () => {
    setView("results");
    searchApi(query, currentUser.token).then((res) => setFoodList(res));
  };

  const handleChange = (e) => {
    setQuery(e.target.value);
  };

  const handleResult = async (e) => {
    let { id, name, brand } = e;
    const nuts = brand
      ? await brandNutrients(id, currentUser.token)
      : await commNutrients(name, currentUser.token);
    console.log(nuts);
    setView("nutrients")
    setNutrients(nuts);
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

  const searchView = () => {
    return (
      <div className="search-bar">
        <div className="text-container">type below to find food items</div>
        <div className="bar-container">
          <input type="text" placeholder="search..." onChange={handleChange} />
          <div className="text-button" onClick={handleSearch}>
            <i className="fas fa-search" />
          </div>
        </div>
      </div>
    );
  };

  const nutrientView = () => {
    return (
      <div className="nutrients">
        {nutrients
          ? `cal: ${nutrients.calories} carbs: ${nutrients.carbs}g fat: ${nutrients.fat}g protein: ${nutrients.protein}g serving: ${nutrients.serving_qty} ${nutrients.serving_unit}`
          : ""}
      </div>
    );
  };

  const resultsList = () => {
    return foodList ? (
      <div className="results-container fade">{populateResultList()}</div>
    ) : (
      <div></div>
    );
  };

  return (
    <div className="search-container fade">
      <div className="back-container">
        <div className="text-button" onClick={handleBack}>
          <i className="fas fa-arrow-left" />
        </div>
      </div>
      {view === "search"
        ? searchView()
        : view === "results"
        ? resultsList()
        : nutrientView()}
      <div></div>
    </div>
  );
};

export default Search;
