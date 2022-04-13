let axios = require("axios").default;
const search = async (query) => {
  let searchRes = await axios
    .get(`https://trackapi.nutritionix.com/v2/search/instant?query=${query.replace(" ", "%20")}`, {
      headers: {
        "x-app-id": process.env.NUT_APP_ID,
        "x-app-key": process.env.NUT_APP_KEY,
      },
    })
    .then((res) => res.data)
    .catch((e) => console.error(e));

  let branded = searchRes.branded.map((e) => ({
    id: e.nix_item_id,
    name: e.food_name,
    brand: e.brand_name,
  }));
  let common = searchRes.common.map((e, i) => ({
    id: i,
    name: e.food_name,
  }));
  return [...branded, ...common];
};

const getBrandedNutrients = async (id) => {
  let result = await axios
    .get(`https://trackapi.nutritionix.com/v2/search/item?nix_item_id=${id}`, {
      headers: {
        "x-app-id": process.env.NUT_APP_ID,
        "x-app-key": process.env.NUT_APP_KEY,
      },
    })
    .then((res) => (res = res.data.foods[0]))
    .catch((e) => console.error(e));

  return {
    serving_qty: result.serving_qty ? Math.round(result.serving_qty) : 0,
    serving_unit: result.serving_unit ? result.serving_unit : 0,
    calories: result.nf_calories ? Math.round(result.nf_calories) : 0,
    carbs: result.nf_total_carbohydrate ? Math.round(result.nf_total_carbohydrate) : 0,
    fat: result.nf_total_fat ? Math.round(result.nf_total_fat) : 0,
    protein: result.nf_protein ? Math.round(result.nf_protein) : 0,
  };
};

const getCommonNutrients = async (name) => {
  let result = await axios
    .post(
      `https://trackapi.nutritionix.com/v2/natural/nutrients`,
      {
        query: name,
      },
      {
        headers: {
          "x-app-id": process.env.NUT_APP_ID,
          "x-app-key": process.env.NUT_APP_KEY,
          "Content-Type": "application/json",
        },
      }
    )
    .then((res) => (res = res.data.foods[0]))
    .catch((e) => console.error(e));
  return {
    serving_qty: result.serving_qty ? Math.round(result.serving_qty) : 0,
    serving_unit: result.serving_unit,
    calories: result.nf_calories ? Math.round(result.nf_calories) : 0,
    carbs: result.nf_total_carbo ? Math.round(result.nf_total_carbo) : 0,
    fat: result.nf_total_fat ? Math.round(result.nf_total_fat) : 0,
    protein: result.nf_protein ? Math.round(result.nf_protein) : 0,
  };
};

module.exports = { search, getBrandedNutrients, getCommonNutrients };
