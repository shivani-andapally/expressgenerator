var express = require('express');
var router = express.Router();
var user = require('../bin/models/user');
var cart = require('../bin/models/user');
var bcrypt = require('bcryptjs');
var nodemailer=require("nodemailer")
var jwt = require("jsonwebtoken")

router.post("/registration",(req,res)=>{
  var newUser=new user();
  user.findOne({username:req.body.username})
  .then(async(data)=>{
    if (data){
      res.send({status:"user already existed"})
    }
    else{
      newUser.username=req.body.username;
      newUser.password=await bcrypt.hash(req.body.password,10);
      newUser.email=req.body.password;
      newUser.phone=req.body.phone;
      newUser.role=req.body.role;
      
      var transporter=nodemailer.createTransport({
        service:'gmail',
        auth:{
          user:"shivaniandapally@gmail.com",
          pass:"qsuw veha egcy etvh"
        }
      })
      var mailOptions={
        from:"shivaniandapally@gmail.com",
        to:`${req.body.email}`,
        subject:"registration successful with ShelfWise",
        text:`Hey ${req.body.username} your registration is successful \n and your password is ${req.body.password}`
      }
      transporter.sendMail(mailOptions,function(err,info){
        if (err){
          console.log(err)
        }
        else{
          console.log("email sent"+info)
        }
      })
      newUser.save()
      .then((data)=>res.send({status:"user registration Successfull"}))
      .catch((err)=>res.send({status:"something went wrong"}))
    }
  })
})

router.post("/login",(req,res)=>{
  user.findOne({username:req.body.username})
  .then(async(data)=>{
    if (data){
      if (await bcrypt.compare(req.body.password,data.password)){
        const token=jwt.sign({userId:data._id},"process.env.secret",{expiresIn:'1h'})
        if (data.role=="user"){
          res.send({status:"login success",role:"user",id:data._id,token:token})
        }
        else{
          res.send({status:"login success",role:"admin",id:data._id,token:token})
        }
      }
      else{
        res.send({status:"username or password incorrect"})
      }
    }
    else{
      res.send({status:"user not found"})
    }
  })
})

router.patch("/passwordchange",(req,res)=>{
  user.findOne({username:req.body.username})
  .then(async(data)=>{
    if (data){
      if (await bcrypt.compare(req.body.oldpassword,data.password)){
        data.password=await bcrypt.hash(req.body.newpassword,10)
        data.save()
        res.send({data:data})
      }
      else{
        res.send({status:"old password not matched"})
      }
    }
    else{
      res.send({status:"user not found"})
    }
  })
})





module.exports = router;
