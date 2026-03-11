const Product = require("../models/product");

exports.createProduct = async(req,res)=>{
  const product = new Product(req.body);
  await product.save();
  res.json(product);
};

exports.getProducts = async(req,res)=>{

  const {name,category,minPrice,maxPrice} = req.query;

  let filter = {};

  if(name){
    filter.name = { $regex:name,$options:"i" };
  }

  if(category){
    filter.category = category;
  }

  if(minPrice || maxPrice){
    filter.price = {};

    if(minPrice) filter.price.$gte = minPrice;
    if(maxPrice) filter.price.$lte = maxPrice;
  }

  const products = await Product.find(filter);

  res.json(products);
};

exports.updateProduct = async(req,res)=>{
  const product = await Product.findByIdAndUpdate(req.params.id,req.body,{new:true});
  res.json(product);
};

exports.deleteProduct = async(req,res)=>{
  await Product.findByIdAndDelete(req.params.id);
  res.json({message:"Product deleted"});
};