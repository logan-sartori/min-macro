import React, {useEffect, useState} from "react";
import Modal from "./modal";
import SearchBar from "./searchBar";

const test_data = [{
  name: "protein bar",
  servings: 2,
  protein: 21,
  carbs: 16,
  fat: 8,
  calories: 210
}, {
  name: "cake",
  servings: 2,
  protein: 5,
  carbs: 34,
  fat: 21,
  calories: 520
}, {
  name: "cereal",
  servings: 1,
  protein: 30,
  carbs: 50,
  fat: 8,
  calories: 421
}]

const Track = () => {
  const [data, setData] = useState([]);
  const [isOpen, setIsOpen] = useState(false);

  const populateTable = () => {
    return data.map(i => {
      return (
      <tr>
        <td key={1}>{i.name}</td>
        <td key={2}>{i.servings}</td>
        <td key={3}>{i.protein}</td>
        <td key={4}>{i.carbs}</td>
        <td key={5}>{i.fat}</td>
        <td key={6}>{i.calories * i.servings}</td>
      </tr>)
    })
  }

  const Footer = () => {
    return (
      <tfoot className="footer">
        <tr>
          <td>total</td>
          <td>{data.reduce((a,v) => a = a + v.servings, 0)}</td>
          <td>{data.reduce((a, v) => a = a + v.protein, 0)}</td>
          <td>{data.reduce((a, v) => a = a + v.carbs, 0)}</td>
          <td>{data.reduce((a, v) => a = a + v.fat, 0)}</td>
          <td>{data.reduce((a, v) => a = a + v.calories * v.servings, 0)}</td>
        </tr>
      </tfoot>
    );
  }

  const handleClear = () => {
    setData([]);
  }

  useEffect(() => {
    populateTable();
    setData(test_data);
  }, [populateTable]);


  return (
    <div className="track fade">
      <div className="title">macro track</div>
      <Modal open={isOpen} title="search" onClose={() => setIsOpen(false)}>
        <SearchBar />
      </Modal>
      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>food item</th>
              <th>servings</th>
              <th>protein</th>
              <th>carbs</th>
              <th>fat</th>
              <th>calories</th>
              <th></th>
            </tr>
          </thead>
          <tbody className="fade">
            {populateTable()}
          </tbody>
          <Footer />
        </table>
      </div>
      <div className="controls">
        <div className="button" onClick={() => setIsOpen(true)}><i className="fas fa-search"></i>search</div>
        <div className="button" onClick={handleClear}><i className="far fa-times-circle"></i>clear</div>
      </div>
    </div>
  );
};

export default Track;
