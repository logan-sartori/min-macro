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

export { saveFood };
