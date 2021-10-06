
import fetch from ("node-fetch");
const search = async (query) => {
  try {
    const res = await fetch(`https://trackapi.nutritionix.com/v2/search/instant?query=${query.replace(" ", "%20")}`, {
      method: "GET",
      headers: {
        "x-app-id": process.env.NUT_APP_ID,
        "x-app-key": process.env.NUT_APP_KEY
      }
    });
  } catch (e) {
    console.log(e);
  }
  
};

module.exports = search;
