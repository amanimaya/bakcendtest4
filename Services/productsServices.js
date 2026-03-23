//importingmodelproduct
const Product = require("../Models/productsModels");

//postproductfunction
const createProduct = (data) => {
  return Product.create(data);
};

//getallproductsfunction
const getallProducts=async()=>{
  return await Product.find()
};

//getproductbyidfunction
const getproductbyid=async(id)=>{
  return await Product.findById(id);
}

//deleteproductfunction
const deleteproduct=async(id)=>
{
  return await Product.findByIdAndDelete(id);
}

//putproductfunctiob
const putproduct=async(id,jsonproduct)=>{
  return await Product.findByIdAndUpdate(id,jsonproduct);
}

//patchproductfunction
const putchproduct=async(id,jsonproduct)=>{
  return await Product.findByIdAndUpdate(id,jsonproduct);
}

//service to return only products where price >100
const expensiveProdut=async()=>
{
 return await Product.find({price:{$gt:100}})
}
//exportindproductsfunctions
module.exports = {
  createProduct,
  getallProducts,
  getproductbyid,
  deleteproduct,
   putproduct,
   putchproduct,
   expensiveProdut

};
