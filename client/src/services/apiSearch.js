const searchApi = async (query, token) => {
  return await fetch(`http://localhost:3000/api/search?query=${query}`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  }).then((res) => res.json());
};

const brandNutrients = async (id, token) => {
  return await fetch(`http://localhost:3000/api/search/branded?query=${id}`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  }).then((res) => res.json());
};

const commNutrients = async (name, token) => {
  console.log(name)
  return await fetch(`http://localhost:3000/api/search/common?query=${name}`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  }).then((res) => res.json());
};

export { searchApi, brandNutrients, commNutrients };
