var mongoose=require('mongoose')
const product = require('./product')
var cartSchema=new mongoose.Schema(
{
    productId:any,
    productName:any,
    productDescription:any,
    productPrice:any,
    productCategory:any,
    productImage:any,
})
module.exports=mongoose.model('cart',cartSchema)