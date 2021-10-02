import React, {useEffect, useState} from "react";
import { useAuth } from "../services/authContext";
import Modal from "./modal";
import SearchBar from "./searchBar";

const test_data = [{
  name: "protein bar",
  protein: 21,
  carbs: 16,
  fat: 8,
  calories: 210
}, {
  name: "cake",
  protein: 5,
  carbs: 34,
  fat: 21,
  calories: 520
}, {
  name: "cereal",
  protein: 30,
  carbs: 50,
  fat: 8,
  calories: 421
}]

const Track = () => {
  const { currentUser } = useAuth();
  const [data, setData] = useState([]);
  const [isOpen, setIsOpen] = useState(false);

  const populateTable = () => {
    return data.map(i => {
      return (
      <tr>
        <td>{i.name}</td>
        <td>{i.protein}</td>
        <td>{i.carbs}</td>
        <td>{i.fat}</td>
        <td>{i.calories}</td>
      </tr>)
    })
  }

  const Footer = () => {
    return (
      <tfoot className="footer">
        <tr>
          <td>total</td>
          <td>{data.reduce((a, v) => a = a + v.protein, 0)}</td>
          <td>{data.reduce((a, v) => a = a + v.carbs, 0)}</td>
          <td>{data.reduce((a, v) => a = a + v.fat, 0)}</td>
          <td>{data.reduce((a, v) => a = a + v.calories, 0)}</td>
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
  }, []);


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
              <th>protein</th>
              <th>carbs</th>
              <th>fat</th>
              <th>calories</th>
            </tr>
          </thead>
          <tbody className="fade">
            {populateTable()}
          </tbody>
          <Footer />
        </table>
      </div>
      <div className="controls">
        <div className="button" onClick={() => setIsOpen(true)}>search</div>
        <div className="button" onClick={handleClear}>clear</div>
      </div>
    </div>
  );
};

export default Track;
