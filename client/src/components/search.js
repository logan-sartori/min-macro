import { load } from "dotenv";
import React, { useState } from "react";
import { useHistory } from "react-router-dom";
import { searchApi, brandNutrients, commNutrients } from "../services/apiSearch";
import { useAuth } from "../services/authContext";
import { saveFood } from "../services/database";

const Search = () => {
  const [query, setQuery] = useState("");
  const { currentUser } = useAuth();
  const [foodList, setFoodList] = useState();
  const [nutrients, setNutrients] = useState();
  const [view, setView] = useState("search");
  const [selectedFood, setSelectedFood] = useState();
  const [status, setStatus] = useState("");
  const [searchMessage, setSearchMessage] = useState();
  const [loading, setLoading] = useState(false);
  const [quantity, setQuantity] = useState();
  const [date, setDate] = useState(new Date().toDateString());
  let history = useHistory();

  const handleBack = () => {
    if (view === "nutrients") {
      setView("search");
      setQuantity();
      setStatus("");
      setLoading(false);
    } else {
      history.push("/home");
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (query === "") {
      setSearchMessage("please enter a search query");
    } else {
      setLoading(true);
      setSearchMessage();
      setFoodList();
      searchApi(query, currentUser.token).then((res) => setFoodList(res));
    }
  };

  const handleChange = (e) => {
    setQuery(e.target.value);
    if (e.target.value.length === 0) {
      setFoodList();
    }
  };

  const handleResult = async (e) => {
    let { id, name, brand } = e;
    setSelectedFood(name);
    const nuts = brand ? await brandNutrients(id, currentUser.token) : await commNutrients(name, currentUser.token);
    setView("nutrients");
    setNutrients(nuts);
  };

  const populateResultList = () => {
    if (foodList.length === 0) {
      return <div>no results found</div>;
    } else {
      return foodList.map((f) => {
        return (
          <div
            key={f.id}
            name={f.id}
            className="result"
            onClick={() => handleResult({ id: f.id, name: f.name, brand: f.brand })}
          >
            <span className="brand">{f.brand ? `${f.brand}: ` : ""}</span>
            {f.name.length > 50 ? `${f.name.substring(0, 50)} ...` : f.name}
          </div>
        );
      });
    }
  };

  const searchView = () => {
    return (
      <div className="search-wrapper">
        <div className="search-bar">
          <div className="text-container">type below to find food items</div>
          <div className="bar-container">
            <form onSubmit={handleSearch}>
              <input type="text" placeholder="search..." onChange={handleChange} />
            </form>
            <div className="text-button" onClick={handleSearch}>
              <i className="fas fa-search" />
            </div>
          </div>
          {searchMessage ? <div className="query">{searchMessage}</div> : ""}
        </div>
        {!foodList && loading ? loadingView() : foodList ? resultsList() : ""}
      </div>
    );
  };

  const loadingView = () => {
    return (
      <div className="loading-wrapper">
        <div className="loading"></div>
      </div>
    );
  };

  const previousDate = async () => {
    const currentDate = new Date(date);
    currentDate.setDate(currentDate.getDate() - 1);
    setDate(currentDate.toDateString());
  };

  const nextDate = async () => {
    const currentDate = new Date(date);
    currentDate.setDate(currentDate.getDate() + 1);
    setDate(currentDate.toDateString());
  };

  const handleSave = async () => {
    await saveFood(
      {
        username: currentUser.username,
        date: date,
        food: {
          name: selectedFood,
          calories: nutrients.calories,
          carbs: nutrients.carbs,
          fat: nutrients.fat,
          protein: nutrients.protein,
          serving_qty: nutrients.serving_qty,
          serving_unit: nutrients.serving_unit,
          amount: !quantity ? 1 : quantity,
        },
      },
      currentUser.token
    ).then((res) => setStatus(res.result));
  };

  const handleQuantity = (e) => {
    setQuantity(e.target.value);
  };

  const nutrientView = () => {
    return (
      <div className="nutrients-wrapper fade">
        <div className="nutrient-header">
          <div className="">nutrient results</div>
          <input id="quantity" type="text" placeholder="quantity" onChange={handleQuantity} />
        </div>
        <div className="nutrients-container fade">
          <div className="title query">
            {selectedFood.length > 50 ? `${selectedFood.substring(0, 50)} ...` : selectedFood}
          </div>
          <div className="item">
            <span className="type">cals: </span>
            {nutrients ? nutrients.calories : "-"}
          </div>
          <div className="item">
            <span className="type">carbs: </span>
            {nutrients ? nutrients.carbs + "g" : "-"}
          </div>
          <div className="item">
            <span className="type">fat: </span>
            {nutrients ? nutrients.fat + "g" : "-"}
          </div>
          <div className="item">
            <span className="type">protein: </span>
            {nutrients ? nutrients.protein + "g" : "-"}
          </div>
          <div className="item">
            <span className="type">serving: </span>
            {nutrients ? nutrients.serving_qty + " " + nutrients.serving_unit : "-"}
          </div>
        </div>
        <div className="bottom-wrapper">
          <div className="date-container">
            <div className="text-button" onClick={previousDate}>
              <i className="fas fa-arrow-left" />
            </div>
            <div className="sub">{date}</div>
            <div className="text-button" onClick={nextDate}>
              <i className="fas fa-arrow-right" />
            </div>
          </div>

          <div className="button-container">
            <div className="button" onClick={handleBack}>
              <i className="fas fa-arrow-left" />
              back
            </div>
            <div className="button" onClick={handleSave}>
              <i className="fas fa-plus" />
              save
            </div>
          </div>
        </div>

        <div className="status-wrapper query">
          {status === "success" ? "saved food!" : status === "" ? "" : "error saving"}
        </div>
      </div>
    );
  };

  const resultsList = () => {
    return (
      <>
        <div className="results-wrapper fade">
          {foodList ? (
            <div className="results-container fade">{populateResultList()}</div>
          ) : (
            <div className="loading-wrapper">
              <div className="loading"></div>
            </div>
          )}
          <div className="button-container">
            <div className="button" onClick={handleBack}>
              <i className="fas fa-arrow-left" />
              back
            </div>
          </div>
        </div>
      </>
    );
  };

  return <div className="search-container fade">{view === "search" ? searchView() : nutrientView()}</div>;
};

export default Search;
