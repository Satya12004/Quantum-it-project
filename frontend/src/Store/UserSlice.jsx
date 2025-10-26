import { createSlice, createAsyncThunk} from '@reduxjs/toolkit'

import axios from 'axios'
let UserDetails=JSON.parse(localStorage.getItem('Users'))
console.log(UserDetails)
const initialState = {
  Login:UserDetails?UserDetails.Login:false,
  user:UserDetails?UserDetails.User:'',
  token:UserDetails?UserDetails.token:''
}
export const fetchUserBytoken = createAsyncThunk(
  'fetchUserBytoken',
  async (token) => {
    const response = await axios.get('http://localhost:8080/users//LoginUser',{
      headers:{
       'Authorization':token
      }
    })
    console.log(response)
    return response.data
  },
)
export const UserSlice = createSlice({
  name: 'User',
  initialState,
  reducers: {
    UserLogin: (state,action) => {
      console.log(action)
     state.Login=true;
     state.user=action.payload.User;
    state.token=action.payload.token
    },

    UserLogOut: (state,action) => {
      console.log(action)
     state.Login=false;
     state.user='';
    state.token='';
    localStorage.removeItem('Users')
    },
   
  },
  extraReducers: (builder) => {
    // Add reducers for additional action types here, and handle loading state as needed
    builder.addCase(fetchUserBytoken.fulfilled, (state, action) => {
      console.log(action)
      // Add user to the state array
      state.user=action.payload
    })
  },

})

// Action creators are generated for each case reducer function
export const { UserLogin,UserLogOut } = UserSlice.actions

export default UserSlice.reducer