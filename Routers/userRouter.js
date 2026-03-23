//importing expresss
const express = require("express");
//creating router
const router = express.Router();
//importingproductscontroller
const controller=require("../Controllers/userController")

//creteuserrouter
router.post("/",controller.postUserController)

//getuseresrouter
router.get("/",controller.getUsersController)

//getuserbyidrouter
router.get("/:id",controller.getUserByIdController)

//deleteuserrouter
router.delete("/:id",controller.deleteUserControleer)

//putuserrouter
router.put("/:id",controller.putUserControlller)

//patchuser
router.patch("/:id",controller.pachUserControlller)

//exportingrouter
module.exports=router;