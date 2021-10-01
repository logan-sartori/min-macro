import React from "react";

const Track = () => {
  return (
    <div className="track">
      <h1>track page</h1>
      <div className="table">
        <table>
          <thead>
            <tr>
              <th>food item</th>
              <th>calories</th>
              <th>protein</th>
              <th>carbs</th>
              <th>fat</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>protein bar</td>
              <td>121</td>
              <td>21</td>
              <td>10</td>
              <td>15</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Track;
