//importing the admin model
const adminmodel=require("../Models/adminModels")

//creating  admin 

const createAdmin=(data)=>
{
   return adminmodel.create(data);
};

const getAdmins=()=>{
    return adminmodel.find();
}

const getAdminById=(id)=>{
    return adminmodel.findById(id);
}

const deleteAdmin=(id)=>{
    return adminmodel.findByIdAndDelete(id);
};

const putAdmin=(id,json)=>{
    return adminmodel.findByIdAndUpdate(id,json);
}

const puchAdmin=(id,json)=>{
    return adminmodel.findByIdAndUpdate(id,json)
}


module.exports={
    putAdmin,
    puchAdmin,
    deleteAdmin,
    getAdminById,
    getAdmins,
    createAdmin



}