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

  let brand = await Promise.all(
    branded.map(async (e) => {
      let result = await axios
        .get(`https://trackapi.nutritionix.com/v2/search/item?nix_item_id=${e.id}`, {
          headers: {
            "x-app-id": process.env.NUT_APP_ID,
            "x-app-key": process.env.NUT_APP_KEY,
          },
        })
        .then((res) => (res = res.data.foods[0]))
        .catch((e) => console.error(e));
      return {
        ...e,
        serving_qty: result.serving_qty,
        serving_unit: result.serving_unit,
        calories: result.nf_calories,
        carbs: result.nf_total_carbohydrate,
        fat: result.nf_total_fat,
        protein: result.nf_protein,
      };
    })
  );
    console.log(brand)
  // let com = await Promise.all(
  //   common.map(async (e) => {
  //     let result = await axios
  //       .post(`https://trackapi.nutritionix.com/v2/natural/nutrients`, {
  //         headers: {
  //           "x-app-id": process.env.NUT_APP_ID,
  //           "x-app-key": process.env.NUT_APP_KEY,
  //           "Content-Type": "application/json",
  //         },
  //         data: {
  //           "query": e.name,
  //         },
  //       })
  //       .then((res) => (res = res.data.foods[0]))
  //       .catch((e) => console.error(e));
  //     return {
  //       ...e,
  //       serving_qty: result.serving_qty,
  //       serving_unit: result.serving_unit,
  //       calories: result.nf_calories,
  //       carbs: result.nf_total_carbo,
  //       fat: result.nf_total_fat,
  //       protein: result.nf_protein,
  //     };
  //   })
  // );
  // console.log([...brand, ...common]);
  return [...branded, ...common];
};

module.exports = search;
