import React, { useState } from "react";
import { useAuth } from "../services/authContext";
import { saveFood } from "../services/database";

const Create = ({ date, setCreateView }) => {
  const { currentUser } = useAuth();
  const [errorMessage, setErrorMessage] = useState();

  const [food, setFood] = useState({
    name: "",
    calories: 0,
    carbs: 0,
    fat: 0,
    serving_unit: "",
    serving_qty: "",
    amount: 0,
  });

  const handleSave = async () => {
    if (food.name === "") {
      return
    }
    
    await saveFood(
      {
        username: currentUser.username,
        date: date,
        food: food,
      },
      currentUser.token
    ).then((res) => {
      res.result === "success";
      setCreateView(false);
    });
  };

  return (
    <div className="create-wrapper fade">
      <div className="wrapper">
        <div className="input-wrapper">
          <div className="top-text">enter food values</div>
          <input type="text" placeholder="name" onChange={(e) => setFood({ ...food, name: e.target.value })}></input>
          <input
            type="text"
            placeholder="calories"
            onChange={(e) => setFood({ ...food, calories: e.target.value })}
          ></input>
          <input type="text" placeholder="carbs" onChange={(e) => setFood({ ...food, carbs: e.target.value })}></input>
          <input type="text" placeholder="fat" onChange={(e) => setFood({ ...food, fat: e.target.value })}></input>
          <input
            type="text"
            placeholder="protein"
            onChange={(e) => setFood({ ...food, protein: e.target.value })}
          ></input>
          <input
            type="text"
            placeholder="serving unit"
            onChange={(e) => setFood({ ...food, serving_unit: e.target.value })}
          ></input>
          <input
            type="text"
            placeholder="serving quantity"
            onChange={(e) => setFood({ ...food, serving_qty: e.target.value })}
          ></input>
          <input
            type="text"
            placeholder="amount"
            onChange={(e) => setFood({ ...food, amount: e.target.value })}
          ></input>
        </div>
        <div className="button-container" onClick={handleSave}>
          <div className="button" onClick={() => setCreateView(false)}>
            <i className="fas fa-arrow-left" />
            back
          </div>
          <div className="button">
            <i className="fas fa-plus" />
            save
          </div>
        </div>
      </div>
    </div>
  );
};

export default Create;
