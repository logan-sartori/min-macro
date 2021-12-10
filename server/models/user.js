const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    minlength: 3,
    maxlength: 15,
    required: true,
    trim: true,
  },
  password: {
    type: String,
    minlength: 3,
    required: true,
  },
  log: [
    {
      date: String,
      foods: [
        {
          name: String,
          calories: Number,
          fat: Number,
          carbs: Number,
          protein: Number,
          serving_qty: Number,
          serving_unit: String,
          amount: Number,
        },
      ],
    },
  ],
  settings: {
    goalCalories: Number
  }
});

userSchema.set("toJSON", {
  transform: (_document, returnedObject) => {
    returnedObject.id = returnedObject._id.toString();
    delete returnedObject._id;
    delete returnedObject.__v;
  },
});

module.exports = mongoose.model("User", userSchema);
