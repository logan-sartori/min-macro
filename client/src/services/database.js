const saveFood = async (userFood, token) => {
  return await fetch(`http://localhost:3000/api/save`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(userFood),
  }).then((res) => res.json());
};

const getFoods = async (username, date, token) => {
  return await fetch(`http://localhost:3000/api/foods?user=${username}&date=${date}`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  }).then((res) => res.json()).then((res) => res.map(food => {
    return {
      _id: food._id,
      name: food.name,
      calories: food.calories == undefined ? 0 : food.calories,
      carbs: food.carbs == undefined ? 0 : food.carbs,
      fat: food.fat == undefined ? 0 : food.fat,
      protein: food.protein == undefined ? 0 : food.protein,
      serving_qty: food.serving_qty,
      serving_unit: food.serving_unit,
      amount: food.amount
    }
  }));
};

const deleteFood = async (userFood, token) => {
  return await fetch(`http://localhost:3000/api/delete-food`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(userFood),
  }).then((res) => res.json());
};

const editFood = async (userFood, token) => {
  return await fetch(`http://localhost:3000/api/edit-food`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(userFood),
  }).then((res) => res.json());
}

export { saveFood, getFoods, deleteFood, editFood };
