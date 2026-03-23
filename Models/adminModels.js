//importing mongoose
const mongoose = require("mongoose")

//admin schema
const adminSchema= new mongoose.Schema(
    {
        name:String,
        password:String,
        email:String,
        number:String

    }
)

module.exports=mongoose.model("admins",adminSchema)