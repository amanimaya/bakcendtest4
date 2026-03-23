const modelComment=require("../Models/commentsModel")
//create comment
const createComment = async ({ content, userId, productId }) => {
  return await modelComment.create({
    content,
    user: userId,
    product: productId,
  })
}

//get product comment 
const getPostComments=async (idproduct)=>{
    return await modelComment.find({ product: idproduct })
}

//get comment by id
const getCommentById=(id)=>{
    return modelComment.findById(id)
}

//deletecomment
const deleteComment=(id)=>{
    return modelComment.findByIdAndDelete(id)
}

module.exports = { createComment,getPostComments,getCommentById, deleteComment }