import React, { useCallback, useEffect, useState } from "react";
import { useAuth } from "../services/authContext";
import { getFoods, deleteFood } from "../services/database";

const Track = () => {
  const [data, setData] = useState([]);
  const { currentUser } = useAuth();
  const totalCal = data.reduce((a, v) => (a = a + v.calories * v.amount), 0);
  const totalFat = data.reduce((a, v) => (a = a + v.fat * v.amount), 0);
  const totalCarb = data.reduce((a, v) => (a = a + v.carbs * v.amount), 0);
  const totalProtein = data.reduce((a, v) => (a = a + v.protein * v.amount), 0);
  const [selected, setSelected] = useState();

  const handleClick = (idx) => {
    setSelected(idx);
  };
  const populateList = useCallback(() => {
    return data.map((food, idx) => {
      return (
        <tr key={idx}>
          <td className={idx === selected ? "sub selected" : ""} onClick={() => handleClick(idx)}>
            <span className="selectable">{food.name}</span>
          </td>
          <td>{food.calories * food.amount}</td>
          <td>{food.carbs * food.amount}</td>
          <td>{food.fat * food.amount}</td>
          <td>{food.protein * food.amount}</td>
        </tr>
      );
    });
  }, [data, selected]);

  useEffect(() => {
    getFoods(currentUser.username, currentUser.token).then((res) => setData(res));
  }, [selected]);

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

  const handleDelete = async () => {
    const res = await deleteFood({ username: currentUser.username, food: data[selected] }, currentUser.token);
    setSelected();
  };

  return (
    <div className="track-wrapper fade">
      <div className="column-container">
        <div className="top-container">{getDate()}</div>
        <table className="list-container">
          <thead>
            <tr>
              <th key="name">name</th>
              <th key="cals"> cals</th>
              <th key="carbs"> carbs</th>
              <th key="fat"> fat</th>
              <th key="protein"> protein</th>
            </tr>
          </thead>
          <tbody>{populateList()}</tbody>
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
        <div className="button-container">
          <div className="button">
            <i className="fas fa-list"></i>view
          </div>
          <div className="button">
            <i className="fas fa-plus-circle"></i>create
          </div>
          <div className="button" onClick={handleDelete}>
            <i className="fas fa-trash-alt"></i>delete
          </div>
          <div className="button">
            <i className="far fa-times-circle"></i>clear
          </div>
        </div>
      </div>
    </div>
  );
};

export default Track;
