const userCollection=require('../Modal/Modal')
var bcrypt = require('bcryptjs');
var salt = bcrypt.genSaltSync(10);
var jwt = require('jsonwebtoken');
const JWT_SECRET = 'mySecret@123'


const data=async(req,res)=>{
  const {name,email,password,date}=req.body

 try {
   const Email = await userCollection.findOne({email});

    if (Email) {
      return res.status(400).json({msg:'User already exists with this email'});
    }
  let hashedpassword=bcrypt.hashSync(password,salt)
  const data=userCollection.create({
    name,
    email,
    password:hashedpassword,
    date
  })
  res.status(200).json({msg:'user register successfuly'})
 } catch (error) {
  res.status(500).json({msg:'error in user registering',error:error.message})
 }
}


const login=async(req,res)=>{
    // res.json('login is running on 8080')
    const {email,password}=req.body
    try {
      let userdata=await userCollection.findOne({email})
      if (userdata) {
        let comparePassword=bcrypt.compareSync(password,userdata.password)
        if(comparePassword){
          let token = jwt.sign({_id:userdata._id} , JWT_SECRET);
         
          res.cookie('token',token)
          res.status(200).json({msg:'user login successfully',token,userdata})

        }else{
          res.status(404).json({msg:"error  credentials!!"})
        }
      } else {
        res.status(400).json({msg:'user not found pls register first'})
      }
    } catch (error) {
      res.status(500).json({msg:'error in users login',error:error.message})
    }
}
const update=async (req,res)=>{
    // res.json('update is running on 8080')
    const {name,password,role,date}=req.body
  console.log(req.body)
    const id=req.user._id
    console.log(id)
    try {
      if(password){
        var hashedpassword=bcrypt.hashSync(password,salt)
     }
     let userdata=await userCollection.findByIdAndUpdate(id,{name,password:hashedpassword,role,date},{new:true})
      res.status(200).json({msg:`${userdata} user update successfully`})
    } catch (error) {
      
   res.status(500).json({msg:'error in user Updating',error:error.message})
    }
    }
const Delete=async (req,res)=>{
 try {
  let data =await userCollection.findByIdAndDelete(req.users.id)
  res.status(200).json({msg:'user deleted successfully'})
 } catch (error) {
  res.status(500).json({msg:'error in user deleting',error:error.message})
 }
}


const GetLoggedInUser=async(req,res)=>{
  try {
    const getAlluser=await userCollection.find()
    res.status(200).json({msg:"All user data and status",getAlluser})
  } catch (error) {
    res.status(500).json({msg:'error in user finding user data',error:error.message})
  } 
}
module.exports={
    data,
    login,
    update,
    Delete,
   
    GetLoggedInUser,
    
}
