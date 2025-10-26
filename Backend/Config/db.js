const mongoose = require('mongoose');

const ConnectTodb=async()=>{
try {
   
        await mongoose.connect('mongodb://0.0.0.0/Quantum')
         console.log('Connected!');
       } 
catch (error) {
  console.log({msg:'error in connecting database',error:error.message})  
}
}

module.exports=ConnectTodb

