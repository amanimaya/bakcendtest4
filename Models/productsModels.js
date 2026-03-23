//importing mongoose
const mongoose = require("mongoose");

//productshcema
const productsSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  price: {
    type: Number,
    required: true
  }

});

//exportingproductmodel

module.exports = mongoose.model("products", productsSchema);
