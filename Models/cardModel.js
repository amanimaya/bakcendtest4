//importing mongoose
const mongoose = require("mongoose")

//itemcardSchema
const itemCardSchema=mongoose.Schema({
     product: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Product",
    required: true,
  },
  quantity: {
    type: Number,
    required: true,
    min: 1,
    default: 1,
  },
})

//cardSchema
const cardSchema=mongoose.Schema({
     user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true, 
    },
    items: [cartItemSchema],
  },
  { timestamps: true },
)

module.exports = mongoose.model("Cart", cartSchema)