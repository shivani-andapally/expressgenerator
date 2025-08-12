//Create schema for the products 
var mongoose=require('mongoose')
var productschema=new mongoose.Schema(
{
    productName:String,
    ProductDescription:String,
    productPrice:String,
    productImage:String,
    productCategory:String
})
module.exports=mongoose.model('products',productschema)