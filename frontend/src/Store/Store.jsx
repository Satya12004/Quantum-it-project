import { configureStore } from '@reduxjs/toolkit'
import  UserSlice  from './UserSlice'


const store = configureStore({
  reducer:{
    satya: UserSlice,
  }
 
})

export default store