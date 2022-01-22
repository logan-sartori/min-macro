const searchApi = async (query, token) => {
  console.log(process.env.REACT_APP_SERVER_ADDRESS)
  return await fetch(`${process.env.REACT_APP_REACT_APP_SERVER_ADDRESS}/api/search?query=${query}`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  }).then((res) => res.json());
};

const brandNutrients = async (id, token) => {
  return await fetch(`${process.env.REACT_APP_SERVER_ADDRESS}/api/search/branded?query=${id}`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  }).then((res) => res.json());
};

const commNutrients = async (name, token) => {
  return await fetch(`${process.env.REACT_APP_SERVER_ADDRESS}/api/search/common?query=${name}`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  }).then((res) => res.json());
};

export { searchApi, brandNutrients, commNutrients };
