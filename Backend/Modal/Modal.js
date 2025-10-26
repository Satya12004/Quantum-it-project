const mongoose = require('mongoose');
const Schema = mongoose.Schema({
email:{
type:String,
required:[true,'email is required'],
unique:true
},
name:{
    type:String,
    required:[true,'name is required'],
    unique:true,
    minLength:[3,'name should be greater than 3character']
    },
password:{
        type:String,
        required:[true,'password is required'],
},
phone_No:{
            type:String,
           
            }
 
},{timesStamps:true});

Schema.add({
role:{
    type:String,
    default:"Admin"
},
Status:{
    type:String,
    default:"Active"
},
date: {
  type: Date,
  
}

})
module.exports=mongoose.model('user',Schema)