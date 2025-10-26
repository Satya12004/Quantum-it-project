import { useEffect, useState } from 'react'
import Navbar from './Components/Navbar'
import './App.css'
import { BrowserRouter,Routes,Route, Navigate } from 'react-router-dom'
import Home from './Pages/Home'
import Login from './Pages/Login'
import SignUp from './Pages/SignUp'
import { ToastContainer, toast } from 'react-toastify';
import { useDispatch, useSelector } from 'react-redux'



function App() {
  const [count, setCount] = useState(0)
  let dispatch=useDispatch()
  let UserSlice=useSelector((state)=>state.satya)
  console.log(UserSlice)

  let login=UserSlice.Login
  console.log(login)

  let token=UserSlice.token
  console.log(token)


  // useEffect(()=>{
  //   if(token){
  // dispatch(fetchUserBytoken(token))
  // }
  // },[token])

  return (
    <>
    <BrowserRouter>
    <div className=''>
    <Navbar/>
    </div>
    
    <Routes>
     <Route path='/' element={login===true?<Home/>:<Navigate to={'/login'}/>}/>
    
     <Route path='/login' element={login===false?<Login/>:<Navigate to={'/'}/>}/>
     <Route path='/signup' element={login===false?<SignUp/>:<Navigate to={'/'}/>}/>
    
    </Routes>
    <ToastContainer/>
    </BrowserRouter>
    </>
  )
}

export default App
