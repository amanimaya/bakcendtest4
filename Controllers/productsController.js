//importingproductsservices
const services = require("../Services/productsServices");

//postproductcontroller
const createController = async (req, res) => {
  const { name, price } = req.body;
  if (!name || !price) {
    return res.status(400).send("something missing");
  }
  const product = await services.createProduct({ name, price });
  res.status(201).json(product);
};

//getproductscontroller
const getallcontroller=async(req,res)=>{
  const Products= await services.getallProducts()

    if(Products.length==0)
    {
        res.status(404).send("nothing found")
        return
    }
    res.status(200).json(Products)
}

//getproductbyidcontroller
const getbyidcontroller= async(req,res)=>{
      const {id}=req.params

      product1= await services.getproductbyid(id)
       if(!product1)
    {
        res.status(404).send("notfound")
        return
    }
    res.status(200).json(product1) 
}

//putproductcontrolller
const putcontroller=async(req,res)=>{
   const id=req.params.id
    const json=req.body
    if(json.name==null||json.price==null)
    {
        res.status(400).send("somethingmessing")
        return
    }
    const check=await services.putproduct(id,json)
    if(!check)
    {
        res.status(404).send("notfound")
        return
    }
    res.status(200).send("updated") 
}

//deleteproductcontroller
const deletecontroller= async(req,res)=>{
  const id=req.params.id;
     const check=await services.deleteproduct(id)
     if(!check)
     {
        res.status(404).send("notfound")
        return
     }
    
    res.status(200).send("deleted")

}

//patchproductcontroller
const putchcontroller=async(req,res)=>{
        const id=req.params.id
    const json=req.body
    const check=await services.putchproduct(id,json)
    if(!check)
    {
        res.status(404).send("notfound")
        return
    }
    res.status(200).send("updated") 
}
//expensive product controller
const expensiveCotroller=async(req,res)=>
{
 try{
    const products =await services.expensiveProdut();
    if(!products)
    {
       return res.status(200).send("no product with price greater then 100")
    }

    return res.status(200).json(products);


 }catch(err)
 {
    res.status(500).send(err.message);
 }
}
//exportingthecontrollers

module.exports = {
  createController,
  getallcontroller,
  getbyidcontroller,
  putcontroller,
  deletecontroller,
  putchcontroller,
  expensiveCotroller


};
