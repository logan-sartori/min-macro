let axios = require("axios");
const search = async (query) => {
  const foodList = [];
  try {
    return await axios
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
      .then(res => res.data);
      // .then((res) => {
      //   res.branded.array.forEach((e) => {
      //     foodList.push(e.food_name);
      //   });
      //   res.common.array.forEach((e) => {});
      // });
  } catch (e) {
    console.log(e);
  }
};

module.exports = search;
