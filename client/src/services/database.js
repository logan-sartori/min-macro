const saveFood = async (userFood, token) => {
  return await fetch(`${process.env.REACT_APP_SERVER_ADDRESS}/api/save`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(userFood),
  }).then((res) => res.json());
};

const getFoods = async (username, date, token) => {
  return await fetch(`${process.env.REACT_APP_SERVER_ADDRESS}/api/foods?user=${username}&date=${date}`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  }).then((res) => res.json());
};

const getTotals = async (username, token) => {
  return await fetch(`${process.env.REACT_APP_SERVER_ADDRESS}/api/track?username=${username}`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  }).then((res) => res.json());
};

const deleteFood = async (userFood, token) => {
  return await fetch(`${process.env.REACT_APP_SERVER_ADDRESS}/api/delete-food`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(userFood),
  }).then((res) => res.json());
};

const editFood = async (userFood, token) => {
  return await fetch(`${process.env.REACT_APP_SERVER_ADDRESS}/api/edit-food`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(userFood),
  }).then((res) => res.json());
};

const saveSettings = async (settings, token) => {
  return await fetch(`${process.env.REACT_APP_SERVER_ADDRESS}/api/settings`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(settings),
  })
}

const getSettings = async (username, token) => {
  return await fetch(`${process.env.REACT_APP_SERVER_ADDRESS}/api/settings?user=${username}`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  }).then(res => res.json())
}
export { saveFood, getFoods, deleteFood, editFood, getTotals, saveSettings, getSettings };
