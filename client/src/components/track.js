import { set } from "mongoose";
import React, { useCallback, useEffect, useState } from "react";
import { useAuth } from "../services/authContext";
import { getFoods, deleteFood, editFood } from "../services/database";

const Track = () => {
  const [data, setData] = useState([]);
  const { currentUser } = useAuth();
  const totalCal = data.reduce((a, v) => (a = a + v.calories * v.amount), 0);
  const totalFat = data.reduce((a, v) => (a = a + v.fat * v.amount), 0);
  const totalCarb = data.reduce((a, v) => (a = a + v.carbs * v.amount), 0);
  const totalProtein = data.reduce((a, v) => (a = a + v.protein * v.amount), 0);
  const [selected, setSelected] = useState();
  const [edit, setEdit] = useState();
  const [needReload, setNeedReload] = useState(false);


  const editChangeName = async (e) => {
    data[edit].name = e.target.value;
  };
  const editChangeCals = (e) => {
    data[edit].cals = e.target.value;
  };
  const editChangeCarbs = (e) => {
    data[edit].carbs = e.target.value;
  };
  const editChangeFat = (e) => {
    data[edit].fat = e.target.value;
  };
  const editChangeProtein = (e) => {
    data[edit].protein = e.target.value;
  };
  const editChangeNum = (e) => {
    data[edit].amount = e.target.value;
  };

  const populateList = useCallback(() => {
    return data.map((food, idx) => {
      return (
        <tr key={idx}>
          <td className={idx === selected ? "sub selected" : ""} onClick={() => handleClick(idx)}>
            <span className="selectable">
              {edit === idx ? (
                <input className="name-input" type="text" placeholder={food.name} onChange={editChangeName}></input>
              ) : (
                food.name
              )}
            </span>
          </td>
          <td>
            {edit === idx ? (
              <input
                className="number-input"
                type="text"
                placeholder={food.calories * food.amount}
                onChange={editChangeCals}
              ></input>
            ) : (
              food.calories * food.amount
            )}
          </td>
          <td>
            {edit === idx ? (
              <input
                className="number-input"
                type="text"
                placeholder={food.carbs * food.amount}
                onChange={editChangeCarbs}
              ></input>
            ) : (
              food.carbs * food.amount
            )}
          </td>
          <td>
            {edit === idx ? (
              <input
                className="number-input"
                type="text"
                placeholder={food.fat * food.amount}
                onChange={editChangeFat}
              ></input>
            ) : (
              food.fat * food.amount
            )}
          </td>
          <td>
            {edit === idx ? (
              <input
                className="number-input"
                type="text"
                placeholder={food.protein * food.amount}
                onChange={editChangeProtein}
              ></input>
            ) : (
              food.protein * food.amount
            )}
          </td>
          <td>
            {edit === idx ? (
              <input className="number-input" type="text" placeholder={food.amount} onChange={editChangeNum}></input>
            ) : (
              food.amount
            )}
          </td>
        </tr>
      );
    });
  }, [data, selected, edit]);

  useEffect(() => {

  }, [needReload])

  useEffect(() => {
    getFoods(currentUser.username, currentUser.token).then((res) => setData(res));
  }, [selected, needReload]);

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

  const handleEdit = async () => {
    if (edit) {
      setEdit()
      await editFood({username: currentUser.username, food: data[edit]}, currentUser.token)
      setNeedReload(true);
    } else {
      setEdit(selected);
    }
    setSelected();
    
  };

  const handleClick = (idx) => {
    if (!edit && selected !== idx) {
      setSelected(idx);
    } else if (!edit && selected === idx) {
      setSelected();
    }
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
              <th key="quantity"> num</th>
            </tr>
          </thead>
          <tbody>{populateList()}</tbody>
          <tfoot>
            <tr>
              <td>
                <span className="sub">totals</span>
              </td>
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
          <div className="button" onClick={handleEdit}>
            {edit ? (
              <span className="sub">
                <i className="fas fa-list"></i> save
              </span>
            ) : (
              <div>
                <i className="fas fa-list"></i> edit
              </div>
            )}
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
