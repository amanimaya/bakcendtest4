//importingexpress
const express = require("express");
const app = express();
//importingdotenv
const dotenv = require("dotenv");
//importingmongoose
const mongoose = require("mongoose");
dotenv.config();
//importingtherouters
const productRouter = require("./Routers/productsRouters");

//gettheenvinformatins
const port = process.env.port ;
const ConnectingString = process.env.connectingString;
//connectingtomongoode
mongoose.connect(ConnectingString)
  .then(() => console.log("connected"))
  .catch(err => console.error("not connected", err));
//convertobjecttojson
app.use(express.json());
//usetherouterproduct
app.use("/products", productRouter);

//callingtheserver
app.listen(port, () => console.log("system on"));
