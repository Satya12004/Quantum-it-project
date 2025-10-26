const userCollection=require('../Modal/Modal')
const express=require('express');
const {login, Delete, update, data, GetLoggedInUser} = require('../Controller/UserController');
const CheckToken=require('../Middleware/CheckToken')
const router=express.Router()
router.post('/create',data)
router.post('/login',login)
router.put('/update',CheckToken,update)
router.delete('/delete',CheckToken,Delete)
router.get('/Alluser',GetLoggedInUser)




module.exports=router
