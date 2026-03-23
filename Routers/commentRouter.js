//importing express
const express=require("express")

//importing router

const router = express.Router();
//importing Controller
const controller=require("../Controllers/commentsController")

//cretingcommentRouter
router.post("/",controller.createCommentController)
//getproduct's comments Router
router.get("/products/:id",controller.getCommentsController)
//get comment by id controller
router.get("/:id",controller.getCommentByIdController)
//delete comment Router
router.delete("/:id",controller.deleteCommenteController)


module.exports=router