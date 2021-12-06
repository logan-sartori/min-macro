const saveFood = async (food, token) => {
  return await fetch(`http://localhost:3000/api/save`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(food),
  }).then((res) => res.json());
};

const getFoods = async (username, token) => {
  return await fetch(`http://localhost:3000/api/foods?user=${username}`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  }).then((res) => res.json());
};

const deleteFood = async (food, token) => {
  return await fetch(`http://localhost:3000/api/delete-food`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(food),
  }).then((res) => res.json());
};

const editFood = async (food, token) => {
  return await fetch(`http://localhost:3000/api/edit-food`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(food),
  }).then((res) => res.json());
}

export { saveFood, getFoods, deleteFood, editFood };
