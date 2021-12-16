import React, { useCallback, useEffect, useState } from "react";
import { useAuth } from "../services/authContext";
import { getFoods, deleteFood, editFood, getSettings } from "../services/database";
import { useHistory } from "react-router-dom";
import Create from "./create";

const Track = () => {
  const [data, setData] = useState([]);
  const { currentUser } = useAuth();
  const [selected, setSelected] = useState();
  const [edit, setEdit] = useState();
  const [date, setDate] = useState(new Date().toDateString());
  const [createView, setCreateView] = useState(false);
  const [goalCalories, setGoalCalories] = useState();

  useEffect(async () => {
    await getSettings(currentUser.username, currentUser.token).then((res) => setGoalCalories(res.goalCalories));
  });

  useEffect(() => {
    getFoods(currentUser.username, date, currentUser.token).then((res) => setData(res.sort(compare)));
  }, [selected, createView]);

  const totalCal = data.reduce((a, v) => (a = a + v.calories * v.amount), 0);
  const totalFat = data.reduce((a, v) => (a = a + v.fat * v.amount), 0);
  const totalCarb = data.reduce((a, v) => (a = a + v.carbs * v.amount), 0);
  const totalProtein = data.reduce((a, v) => (a = a + v.protein * v.amount), 0);

  function compare(a, b) {
    if (a.name < b.name) {
      return -1;
    }
    if (a.name > b.name) {
      return 1;
    }
    return 0;
  }

  const editChangeName = async (e) => {
    data[edit].name = e.target.value;
  };
  const editChangeCals = (e) => {
    data[edit].calories = e.target.value;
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

  const getDate = () => {
    return (
      <div>
        food log for <span className="sub">{date}</span>
      </div>
    );
  };

  const rowData = (idx, item, editHandler, type) => {
    return (
      <td className={idx === selected ? "sub selected" : ""} onClick={() => handleSelect(idx)}>
        <span className="selectable">
          {edit === idx ? (
            <input
              className={type === "name" ? "name-input" : "number-input"}
              type="text"
              placeholder={item}
              onChange={editHandler}
            ></input>
          ) : (
            item
          )}
        </span>
      </td>
    );
  };

  const populateList = useCallback(() => {
    return data.map((food, idx) => {
      const name = food.name.length > 30 ? food.name.substring(0, 30) + "..." : food.name;
      return (
        <tr key={idx}>
          {rowData(idx, name, editChangeName, "name")}
          {rowData(idx, food.calories, editChangeCals, "num")}
          {rowData(idx, food.carbs, editChangeCarbs, "num")}
          {rowData(idx, food.fat, editChangeFat, "num")}
          {rowData(idx, food.protein, editChangeProtein, "num")}
          <td>{food.serving_qty + " " + food.serving_unit}</td>
          {rowData(idx, food.amount, editChangeNum, "num")}
        </tr>
      );
    });
  }, [data, selected, edit]);

  const handleCreate = () => {
    setCreateView(true);
  };

  const ButtonPanel = () => {
    return (
      <div className="button-container">
        <div className="button" onClick={handleCreate}>
          <i className="fas fa-plus-circle"></i>create
        </div>
        <div className="button" onClick={handleEdit}>
          {edit !== undefined ? (
            <span className="save">
              <i className="fas fa-save"></i> save
            </span>
          ) : (
            <div>
              <i className="fas fa-wrench"></i> edit
            </div>
          )}
        </div>
        <div className="button" onClick={deleteHandler}>
          <i className="fas fa-trash-alt"></i>delete
        </div>
        <div className="button hidden" onClick={clear}>
          <i className="far fa-times-circle"></i>clear
        </div>
      </div>
    );
  };

  const deleteHandler = async () => {
    await deleteFood({ username: currentUser.username, food: data[selected], date: date }, currentUser.token);
    setSelected();
  };

  const clear = async () => {
    await deleteFood({ username: currentUser.username, food: "$$$CLEAR$$$", date: date }, currentUser.token);
    setSelected();
    getFoods(currentUser.username, date, currentUser.token).then((res) => setData(res.sort(compare)));
  };

  const editHandler = async () => {
    await editFood({ username: currentUser.username, food: data[edit], date: date }, currentUser.token);
    setSelected();
  };

  const handleEdit = () => {
    if (edit === undefined) {
      setEdit(selected);
      setSelected();
    } else {
      editHandler();
      setEdit();
    }
  };

  const handleSelect = (idx) => {
    if (edit === undefined) {
      if (selected !== idx) {
        setSelected(idx);
      } else {
        setSelected();
      }
    }
  };

  const previousLog = async () => {
    const currentDate = new Date(date);
    currentDate.setDate(currentDate.getDate() - 1);
    setDate(currentDate.toDateString());
    getFoods(currentUser.username, currentDate.toDateString(), currentUser.token).then((res) =>
      setData(res.sort(compare))
    );
    setSelected();
  };

  const nextLog = async () => {
    const currentDate = new Date(date);
    currentDate.setDate(currentDate.getDate() + 1);
    setDate(currentDate.toDateString());
    await getFoods(currentUser.username, currentDate.toDateString(), currentUser.token).then((res) =>
      setData(res.sort(compare))
    );
    setSelected();
  };

  return (
    <>
      {createView ? (
        <Create date={date} setCreateView={setCreateView} />
      ) : (
        <div className="track-wrapper fade">
          <div className="column-container">
            <div className="calorie-goal">
              <div>
                remaining calories: <span className="sub">{goalCalories - totalCal}</span>
              </div>
            </div>
            <div className="top-container">
              {getDate()}
              <div className="date-buttons">
                <div className="text-button" onClick={previousLog}>
                  previous
                </div>
                <div className="text-button" onClick={nextLog}>
                  next
                </div>
              </div>
            </div>
            <table className="list-container">
              <thead>
                <tr>
                  <th key="name">name</th>
                  <th key="cals"> cals</th>
                  <th key="carbs"> carbs</th>
                  <th key="fat"> fat</th>
                  <th key="protein"> protein</th>
                  <th key="serving"> serving</th>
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
            <ButtonPanel />
          </div>
        </div>
      )}
    </>
  );
};

export default Track;
