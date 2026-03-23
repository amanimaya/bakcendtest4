//improtingthemodel
const User=require("../Models/userModel")

//create user
const createUser=(data)=>{
   return User.create(data);
}

//getalluser
const getUsers=()=>{
    return User.find();
}

//getuserbyid
const getUserById=(id)=>{
    return User.findById(id);
}

//deleteuser
const deleteUser=(id)=>{
    return User.findByIdAndDelete(id);
}

//putuser

const putUser=(id,json)=>{
    return User.findByIdAndUpdate(id,json);
}

//pachuser

const pachUser=(id,json)=>{
    return User.findByIdAndUpdate(id,json);
}

//exporting services
module.exports={
    createUser,
    getUserById,
    getUsers,
    deleteUser,
    putUser,
    pachUser
}