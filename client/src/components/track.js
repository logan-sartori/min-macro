import React, { useCallback, useEffect, useState } from "react";
import Modal from "./modal";
import SearchBar from "./searchBar";

const test_data = [
  {
    name: "protein bar",
    servings: 2,
    protein: 21,
    carbs: 16,
    fat: 8,
    calories: 210,
  },
  {
    name: "cake",
    servings: 2,
    protein: 5,
    carbs: 34,
    fat: 21,
    calories: 520,
  },
  {
    name: "cereal",
    servings: 1,
    protein: 30,
    carbs: 50,
    fat: 8,
    calories: 421,
  },
  {
    name: "protein bar",
    servings: 2,
    protein: 21,
    carbs: 16,
    fat: 8,
    calories: 210,
  },
];

const Track = () => {
  const [data, setData] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const totalCal = data.reduce((a, v) => (a = a + v.calories * v.servings), 0);
  const totalFat = data.reduce((a, v) => (a = a + v.fat), 0);
  const totalCarb = data.reduce((a, v) => (a = a + v.carbs), 0);
  const totalProtein = data.reduce((a, v) => (a = a + v.protein), 0);
  const totalServings = data.reduce((a, v) => (a = a + v.servings), 0);

  const populateTable = useCallback(() => {
    return data.map((i) => {
      return (
        <tr key={i.name}>
          <td>{i.name}</td>
          <td>{i.servings}</td>
          <td>{i.protein}</td>
          <td>{i.carbs}</td>
          <td>{i.fat}</td>
          <td>{i.calories * i.servings}</td>
        </tr>
      );
    });
  }, [data]);

  useEffect(() => {
    setData(test_data);
  }, []);

  const Footer = () => {
    return (
      <tfoot className="footer">
        <tr>
          <td>total</td>
          <td>{totalServings}</td>
          <td>{totalProtein}</td>
          <td>{totalCarb}</td>
          <td>{totalFat}</td>
          <td>{totalCal}</td>
        </tr>
      </tfoot>
    );
  };

  const handleClear = () => {
    setData([]);
  };

  const search = () => {};

  return (
    <>
      <Modal open={isOpen} title="search" onClose={() => setIsOpen(false)}>
        <SearchBar search={search} />
      </Modal>
      <div className="track fade">
        <div className="macro-container">
          <div className="title">
            <span className="text">macro track</span>
          </div>
          <div className="text">
            cal <span className="total">{totalCal}</span>
          </div>
          <div className="text">
            p <span className="total">{totalProtein}</span>
          </div>
          <div className="text">
            c <span className="total">{totalCarb}</span>
          </div>
          <div className="text">
            f <span className="total">{totalFat}</span>
          </div>
        </div>
        <table>
          <thead>
            <tr>
              <th>food item</th>
              <th>servings</th>
              <th>protein</th>
              <th>carbs</th>
              <th>fat</th>
              <th>calories</th>
            </tr>
          </thead>
          <tbody className="fade">{populateTable()}</tbody>
          <Footer />
        </table>
        <div className="controls">
          <div className="button" onClick={() => setIsOpen(true)}>
            <i className="fas fa-search"></i>search
          </div>
          <div className="button" onClick={handleClear}>
            <i className="far fa-times-circle"></i>clear
          </div>
        </div>
      </div>
    </>
  );
};

export default Track;
