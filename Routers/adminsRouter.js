//importing controllers
const controllers=require("../Controllers/adminsController")

//importingexpress
const express=require("express")

//creating router
const router = express.Router();

//postadminrouter
router.post("/",controllers.postAdminController);
//getadminsrouter
router.get("/",controllers.getAdminsController);
//getadminbyidrouter
router.get("/:id",controllers.getAdminByIdController)
//deleteadmincontroller
router.delete("/:id",controllers.deleteAdminController)
//putadminrouter
router.put("/:id",controllers.putAdminController)
//puchadminrouter
router.patch("/:id",controllers.puchAdminController)
//exportingrouter
module.exports=router