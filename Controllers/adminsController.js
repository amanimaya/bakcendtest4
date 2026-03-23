//importing services
const services=require("../Services/adminServices")

//postadmincontroller
const postAdminController=async (req,res)=>{
    const {name,password,email,number}=req.body

    if(name==null||password==null||email==null||number==null)
    {
        res.status(400).send("somthingmessing")
        return
    }

    const admin = await services.createAdmin(req.body)
    res.status(201).send("created")
}

//getalladminscontrollers

const getAdminsController=async (req,res)=>{
    const admins= await services.getAdmins();
    if(admins.lenght==0)
    {
        res.status(404).send("nothigfound")
        return
    }

    res.status(200).json(admins)
}

//getadminbyidcontroller

const getAdminByIdController=async (req,res)=>{
   const id=req.params.id

   const check = await services.getAdminById(id)
   if(!check)
   {
    res.status(404).send("notfound")
    return
   }

   res.status(200).json(check)

}


//deleteadmincontroller

const deleteAdminController=async(req,res)=>{
    const {id}=req.params

    const check= await services.deleteAdmin(id)

    if(!check)
    {
        res.status(404).send("notfound")
        return
    }

    res.status(204).send("deleted")

}

//putadminController

const putAdminController =async (req,res)=>{
    const {id}=req.params
    const json =req.body
    const check= await services.putAdmin(id,json)
   if(json.name==null||json.password==null||json.email==null||json.number==null)
   {
    res.status(400).send("somethingmissing")
        return
   }
   
    if(!check)
    {
        res.status(404).send("notfound")
        return
    }

    res.status(200).send("updated")

}

//puchadmincontroller

const puchAdminController=async (req,res)=>{
    const {id}=req.params
    const json =req.body
    const check= await services.puchAdmin(id,json)
    if(!check)
    {
        res.status(404).send("notfound")
        return
    }

    res.status(200).send("updated")

}


module.exports={
    puchAdminController,
    putAdminController,
    deleteAdminController,
    getAdminByIdController,
    getAdminsController,
    postAdminController
}