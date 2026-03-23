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
const userRouter=require("./Routers/userRouter")
const adminRouter=require("./Routers/adminsRouter")
const commentRouter=require("./Routers/commentRouter")

//gettheenvinformatins
const port = process.env.port ;
const ConnectingString = process.env.connectingString;
//connectingtomongoose
mongoose.connect(ConnectingString)
  .then(() => console.log("connected"))
  .catch(err => console.error("not connected", err));
//convertobjecttojson
app.use(express.json());
//usetherouterproduct
app.use("/products", productRouter);

//usinguserrouter
app.use("/users",userRouter)

//usingadminrouter
app.use("/admins",adminRouter)

//using comment router 
app.use("/comments",commentRouter)



//callingtheserver
app.listen(port, () => console.log("system on"));
