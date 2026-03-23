//importing services
const services=require("../Services/commentsService")
//create comment Controller
const createCommentController=async(req,res)=>{
    const idProduct=req.body.product
    const idUser=req.body.user
    const content=req.body.content
    if(!idProduct||!idUser||!content)
    {
        res.status(400).send("somthingMissing")
        return
    }
    
    await services.createComment( 
         {content: content,
      userId: idUser,
      productId: idProduct,})
    res.status(201).send("created")
}

//get product's comments controller

const getCommentsController=async(req,res)=>{
    idproduct=req.params.id
    
    const check=await services.getPostComments(idproduct)
    if(!check)
    {
        res.status(404).send("nocomment")
        return
    }
    res.status(200).json(check)

}

//get comment by id controller 

const getCommentByIdController=async (req,res)=>{
    idComment=req.params.id
    check = await services.getCommentById(idComment)
    if(!check)
    {
        res.status(404).send("notfound")
        return
    }
    res.status(200).json(check)
}

//delete comment controller

const deleteCommenteController=async (req,res)=>{
 idComment=req.params.id
    check = await services.deleteComment(idComment)
    if(!check)
    {
        res.status(404).send("notfound")
        return
    }
    res.status(200).send("deleted")
}


module.exports={
    deleteCommenteController,
    getCommentByIdController,
    getCommentsController,
    createCommentController
}