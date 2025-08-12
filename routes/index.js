var express = require('express');
var router = express.Router();
var products=require('../bin/models/product');


/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Express' });
});

router.get("/products",(req,res)=>{
  products.find()
  .then((data)=>res.send(data))
  .catch((err)=>console.log(err))
})

router.post("/addproducts",(req,res)=>{
  var myproduct=new products(req.body);
  myproduct.save()
  .then(()=>res.send({status:"product added successfully"}))
  .catch(()=>res.send({status:"something went wrong"}))
})

router.delete("/deleteproducts/:id",(req,res)=>{
  var pid=req.params.id;
  products.findOneAndDelete(pid)
  .then(()=>res.send({status:"product deleted successfully"}))
  .catch(()=>res.send({status:"something went wrong"}))
})

router.patch("/products/:id",(req,res)=>{
  var pid=req.params.id;
  products.findOneAndUpdate({_id:pid},{pid,...req.body})
    .then(()=>res.send({status:"product updated successfully"}))
    .catch(()=>res.send({status:"something went wrong"}))
  
})

router.put("/products/:id",(req,res)=>{
  var pid=req.params.id;
  products.findOneAndReplace({_id:pid},req.body)
    .then(()=>res.send({status:"product Replaced successfully"}))
    .catch(()=>res.send({status:"something went wrong"}))
  
})

// router.post("/addtocart",(req,res)=>{
//   var cartproducts= cart(req.body)
//   cartproducts.save()
//   .then(()=>res.send({status:"Added to cart"}))
//   .catch(()=>res.send({status:"something went wrong"}))
// })

// router.get("/getcartitems",(req,res)=>{
//   cart.find({})
//   .then((data)=>res.send(data))
//   .catch(()=>res.send(err))
// })

module.exports = router;
