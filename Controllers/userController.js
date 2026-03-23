//importing servisec
const services=require("../Services/userServices")

//postusercontroller

const postUserController= async (req,res)=>{
    const {name,password,email}=req.body

    if(name==null||password==null||email==null)
    {
        res.status(400).send("somthingmessing")
        return
    }

    const user = await services.createUser(req.body)
    res.status(201).send("created")
}

//getuserscontroller
const getUsersController= async (req,res)=>{
    const users= await services.getUsers();
    if(users.lenght==0)
    {
        res.status(404).send("nothigfound")
        return
    }

    res.status(200).json(users)
}

//getuserbyidconstroller
const getUserByIdController= async (req,res)=>{
   const id=req.params.id

   const check = await services.getUserById(id)
   if(!check)
   {
    res.status(404).send("notfound")
    return
   }

   res.status(200).json(check)

}

//deleteusers

const deleteUserControleer=async(req,res)=>{
    const {id}=req.params

    const check= await services.deleteUser(id)

    if(!check)
    {
        res.status(404).send("notfound")
        return
    }

    res.status(204).send("deleted")

}

//putuser

const putUserControlller=async (req,res)=>{
    const {id}=req.params
    const json =req.body
    const check= await services.putUser(id,json)
   if(json.name==null||json.password==null||json.email==null)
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

//pachusercontroller

const pachUserControlller=async (req,res)=>{
    const {id}=req.params
    const json =req.body
    const check= await services.pachUser(id,json)
    if(!check)
    {
        res.status(404).send("notfound")
        return
    }

    res.status(200).send("updated")

}

//exportingcontrollers

module.exports={
    postUserController,
    pachUserControlller,
    putUserControlller,
    deleteUserControleer,
    getUsersController,
     getUserByIdController
}