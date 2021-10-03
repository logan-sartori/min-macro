const mongoose = require("mongoose");

const foodSchema = new mongoose.Schema({
  name: String,
  calories: Number,
  fat: Number,
  carbs: Number,
  protein: Number,
});

foodSchema.set("toJSON", {
  transform: (_document, returnedObject) => {
    returnedObject.id = returnedObject._id.toString();
    delete returnedObject._id;
    delete returnedObject.__v;
  },
});

module.exports = mongoose.model("Food", foodSchema);
