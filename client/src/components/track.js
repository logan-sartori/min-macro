import React, { useCallback, useEffect, useState } from "react";
import { useAuth } from "../services/authContext";
import { getFoods } from "../services/saveFood";

const Track = () => {
  const [data, setData] = useState([]);
  const { currentUser } = useAuth();
  // const totalCal = data.reduce((a, v) => (a = a + v.calories * v.servings), 0);
  // const totalFat = data.reduce((a, v) => (a = a + v.fat), 0);
  // const totalCarb = data.reduce((a, v) => (a = a + v.carbs), 0);
  // const totalProtein = data.reduce((a, v) => (a = a + v.protein), 0);
  // const totalServings = data.reduce((a, v) => (a = a + v.servings), 0);

  const populateList = useCallback(() => {
    return data.map((food) => {
      return (
        <tr className="food-container">
            <td>{food.name}</td>
            <td>cal: {food.calories}</td>
            <td>c: {food.carbs}</td>
            <td>f: {food.fat}</td>
            <td>p: {food.protein}</td>
            <td>
              s: {food.serving_qty} {food.serving_unit}
            </td>
        </tr>
      );
    });
  }, [data]);

  useEffect(() => {
    getFoods(currentUser.username, currentUser.token).then((res) => setData(res));
  }, []);

  const handleClick = () => {
    console.log(getFoods(currentUser.username, currentUser.token).then);
  };

  return (
    <div className="track-wrapper">
      <div className="top-container">total cal: 1000 c: 400 f: p: 180</div>
      <div className="column-container">
        <div className="button" onClick={handleClick}>
          click
        </div>
        <table className="list-container">{populateList()}</table>
        <div className="graph-container">This is where the graph goes</div>
      </div>
    </div>
  );
};

export default Track;
