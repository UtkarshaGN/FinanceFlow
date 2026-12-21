"use client"
import { Button } from "@/components/ui/Button"
import { Input } from "@/components/ui/input"
import Link from "next/link"
import { useState } from "react"

function Signup() {
 const [name, setName] = useState('')
 const[email, setEmail] = useState('')
 const[password, setPassword] = useState('')

 let handleSignup=(e: React.FormEvent<HTMLFormElement>)=>{
    e.preventDefault()

    console.log(name, email, password)
  
 }

  return (
    <div className='bg-green-100 min-h-screen flex items-center justify-center'>
    <div className='max-w-[480px] bg-white border border-gray-200 rounded-2xl p-6 '>
      <h1 className='text-center text-2xl font-semibold mb-3'>Signup</h1>
      <form  onSubmit={handleSignup} >
      <Input type='text' 
      placeholder='Name' 
      value={name}
      onChange={(e)=>setName(e.target.value)}
      className='w-full p-2 mb-3'/>

       <Input  type='email' 
       placeholder='Email' 
       value={email}
       onChange={(e)=>setEmail(e.target.value)}
       className='w-full p-2 mb-3'/>


       < Input type='password' 
       placeholder='Password' 
       value={password}
       onChange={(e)=>setPassword(e.target.value)}
       className='w-full p-2 mb-3'/>
       
       <Button  type="submit"  className='w-full p-2 mb-2' >Submit</Button>
       </form>
        <div>
       <p className="text-md mt-4">Already have an account?  <Link  className ="font-semibold" href='/login'> Login</Link></p>
      
      </div>
    </div>
   
    </div>
  )
}

export default Signup