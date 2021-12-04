import React, { useCallback, useEffect, useState } from "react";
import { useAuth } from "../services/authContext";
import { getFoods } from "../services/saveFood";

const Track = () => {
  const [data, setData] = useState([]);
  const { currentUser } = useAuth();
  const totalCal = data.reduce((a, v) => (a = a + v.calories), 0);
  const totalFat = data.reduce((a, v) => (a = a + v.fat), 0);
  const totalCarb = data.reduce((a, v) => (a = a + v.carbs), 0);
  const totalProtein = data.reduce((a, v) => (a = a + v.protein), 0);
  const totalServings = data.reduce((a, v) => (a = a + v.serving_qty), 0);

  const populateList = useCallback(() => {
    return data.map((food) => {
      return (
        <tr className="food-container">
          <td>
            <span className="sub selectable">{food.name}</span>
          </td>
          <td>{food.calories}</td>
          <td>{food.carbs}</td>
          <td>{food.fat}</td>
          <td>{food.protein}</td>
        </tr>
      );
    });
  }, [data]);

  useEffect(() => {
    getFoods(currentUser.username, currentUser.token).then((res) => setData(res));
  }, []);

  const getDate = () => {
    const curr = new Date();
    return (
      <div>
        food log for{" "}
        <span className="sub">
          {curr.getMonth() + 1}/{curr.getDate()}/{curr.getFullYear()}
        </span>
      </div>
    );
  };

  return (
    <div className="track-wrapper fade">
      <div className="top-container">{getDate()}</div>
      <div className="column-container">
        <table className="list-container">
          <th>Name</th> <th>cals</th> <th>carbs</th> <th>fat</th> <th>protein</th> {populateList()}
          <tfoot>
            <tr>
              <td>totals</td>
              <td>
                <span className="sub">{totalCal}</span>
              </td>
              <td>
                <span className="sub">{totalCarb}</span>
              </td>
              <td>
                <span className="sub">{totalFat}</span>
              </td>
              <td>
                <span className="sub">{totalProtein}</span>
              </td>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  );
};

export default Track;
