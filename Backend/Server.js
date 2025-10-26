const express=require('express');
const app=express();
const cors=require('cors')
const cookieParser=require('cookie-parser')
const port=8080;

const ConnectTodb = require('./Config/db');
ConnectTodb()
const UserRouter=require('./Routes/UserRouter')
app.set("view engine","ejs")

app.use(cors())
app.use(express.json())
app.use(cookieParser())
app.get('/',(req,res)=>{
  res.json('welcome SatyA')  
})
app.use('/users',UserRouter)

app.listen(port,()=>{
    console.log(`server is running on port${port}`)
})