import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { toast } from 'react-toastify';

const Home = () => {
  const [users, setusers] = useState([]);
  let copyuser=[...users,]
  console.log(users)
  const getAlluser=async()=>{
    let user =await axios.get("http://localhost:8080/users/Alluser")
    console.log(user)
    let data =user.data.getAlluser

    if(user.status==200){
      toast.success(user.data.msg,{position:"top-center"})
      setusers(data)
    }
  }
  useEffect(()=>{
  getAlluser()
  },[])
 
  return (
   <div className='mt-20'>
    
      
       <div className="overflow-x-auto">
  <table className="min-w-full divide-y divide-gray-200">
    <thead className="bg-gray-100 whitespace-nowrap">
      <tr>
         <th className="px-4 py-4 text-left text-xs font-semibold text-slate-900 uppercase tracking-wider">
          id
        </th>
        <th className="px-4 py-4 text-left text-xs font-semibold text-slate-900 uppercase tracking-wider">
          Name
        </th>
        <th className="px-4 py-4 text-left text-xs font-semibold text-slate-900 uppercase tracking-wider">
          Email
        </th>
        <th className="px-4 py-4 text-left text-xs font-semibold text-slate-900 uppercase tracking-wider">
          Role
        </th>
        <th className="px-4 py-4 text-left text-xs font-semibold text-slate-900 uppercase tracking-wider">
          Date of Birth
        </th>
        <th className="px-4 py-4 text-left text-xs font-semibold text-slate-900 uppercase tracking-wider">
          Actions
        </th>
      </tr>
    </thead>
    <tbody className="bg-white divide-y divide-gray-200 whitespace-nowrap">
    {users.map((user,i)=>{
    return  <tr className='border-2'>
         <td className="px-4 py-4 text-sm text-slate-900 font-medium">
          {i+1}
        </td>
        <td className="px-4 py-4 text-sm text-slate-900 font-medium">
          {user.name}
        </td>
        <td className="px-4 py-4 text-sm text-slate-600 font-medium">
          {user.email}
        </td>
        <td className="px-4 py-4 text-sm text-slate-600 font-medium">
          {user.role}
        </td>
        <td className="px-4 py-4 text-sm text-slate-600 font-medium">
          {user.date}
        </td>
        <td className="px-4 py-4 text-sm text-slate-600 font-medium">
          {user.Status}
        </td>
      </tr>
      })
    }
    
    </tbody>
  </table>
</div>

     
    
   </div>
    
  )
}

export default Home
