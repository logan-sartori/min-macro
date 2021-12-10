const saveFood = async (userFood, token) => {
  return await fetch(`http://10.0.0.55:3000/api/save`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(userFood),
  }).then((res) => res.json());
};

const getFoods = async (username, date, token) => {
  return await fetch(`http://10.0.0.55:3000/api/foods?user=${username}&date=${date}`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  }).then((res) => res.json());
};

const getTotals = async (username, token) => {
  return await fetch(`http://10.0.0.55:3000/api/track?username=${username}`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  }).then((res) => res.json());
};

const deleteFood = async (userFood, token) => {
  return await fetch(`http://10.0.0.55:3000/api/delete-food`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(userFood),
  }).then((res) => res.json());
};

const editFood = async (userFood, token) => {
  return await fetch(`http://10.0.0.55:3000/api/edit-food`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(userFood),
  }).then((res) => res.json());
};

const saveSettings = async (settings, token) => {
  return await fetch(`http://10.0.0.55:3000/api/settings`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(settings),
  })
}

const getSettings = async (username, token) => {
  return await fetch(`http://10.0.0.55:3000/api/settings?user=${username}`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  }).then(res => res.json())
}
export { saveFood, getFoods, deleteFood, editFood, getTotals, saveSettings, getSettings };
