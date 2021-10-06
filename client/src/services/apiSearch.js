const fetch = require("node-fetch");
const searchApi = async (query, token) => {
  return await fetch(`http://localhost:3000/api/search?query=${query}`, {
    method: "GET",
    headers: {
      "Authorization": `Bearer ${token}`,
    },
  }).then((res) => res.json());
};

export {searchApi} ;
