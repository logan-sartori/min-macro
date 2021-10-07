let axios = require("axios");
const search = async (query) => {
  const foodList = [];
  const result = await axios
    .get(
      `https://trackapi.nutritionix.com/v2/search/instant?query=${query.replace(
        " ",
        "%20"
      )}`,
      {
        headers: {
          "x-app-id": process.env.NUT_APP_ID,
          "x-app-key": process.env.NUT_APP_KEY,
        },
      }
    )
    .then((res) => res.data);
  branded = result.branded.map((e, i) => ({
    id: i,
    name: e.food_name,
    brand: e.brand_name,
  }));
  common = result.common.map((e, i) => ({
    id: i + branded.length,
    name: e.food_name,
  }));
  return [...branded, ...common];
};

const nutrients = (resultsList) => {
  var toReturn = [];
};

module.exports = search;
