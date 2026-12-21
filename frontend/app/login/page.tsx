"use client"
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/input'
import React, { useState } from 'react'

function Login() {
   const[email, setEmail] = useState('')
   const[password, setPassword] = useState('')
  
   let handleLogin=(e: React.FormEvent<HTMLFormElement>)=>{
      e.preventDefault()
  
      console.log( email, password)
    
   }
  return (
    <div className='bg-green-100 flex justify-center items-center min-h-screen'>
      <div className='max-w-[480px]  border border-gray-100 shadow-md rounded-2xl bg-white p-6' >
        
      <h1 className='text-center font-semibold text-2xl mb-4 '>Login</h1>
      <form onSubmit={handleLogin}>
        <Input type='email' placeholder='Email' className='w-full p-2 mb-3' 
         value={email}
       onChange={(e)=>setEmail(e.target.value)}/>
         <Input type='password' placeholder='Password' className='w-full p-2 mb-3' value={password}
       onChange={(e)=>setPassword(e.target.value)}/>


         <Button  type="submit"  className="cursor-pointer w-full p-2 mt-4">Submit</Button>
      </form>
      </div>
    </div>
  )
}

export default Login
