//importing expresss
const express = require("express");
//creating router
const router = express.Router();
//importingproductscontroller
const controller = require("../Controllers/productsController");

//postproductrouters
router.post("/", controller.createController);
//getallproductsrouter
router.get("/",controller.getallcontroller);
//deleteproductrouter
router.delete("/:id",controller.deletecontroller);
//putproductrouter
router.put("/:id",controller.putchcontroller);
//patchproductrouter
router.patch("/:id",controller.putchcontroller);
//getproductbyidrouter
router.get("/:id",controller.getbyidcontroller)
//getexpensiveProductrouter
router.get("/expensive",controller.expensiveCotroller)

//exportingtherouter
module.exports = router;
