 import React, { useEffect } from 'react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
  
const Login = () => {
     const [users, setUsers] = useState(( )=>
{  return  JSON.parse(localStorage.getItem("users"))||[]
})


 const [username, setUsername] = useState("")
const [email, setEmail] = useState("")
const [pass, setPass] = useState("")
const [logemail, setEmaillog] = useState("")
const [logpass, setPasslog] = useState("")
const [conpass, setConpass] = useState("")
const [error1 ,setError1] = useState("")
    const [error2 ,setError2] = useState("")

      const [error3 ,setError3] = useState("")
       const x=  useNavigate()

  useEffect(()=>{


  if(!email ) 
  {
    setError1("please enter your email")
    
  }
   else
         {  setError1(" ")  }
 
  if(!pass) 
  {
    setError2("Please enter your password")
  }
   else
         {  setError2(" ")  }


  if(pass !== conpass){
    setError3("password not match")
    
   }
     else
         {  setError3(" ")  }
 
},[ email,pass,conpass])
const handle=()=>{
 const newUser = { username:username, email:email, password: pass,id:Math.random()*100,reppas:conpass }
 
  const exist = users.find(u=>u.email === email )
  if(exist && email!=="" &&pass!=""&&conpass!="")
  {
     alert("email already exist")
     return
  }

  else
     {
 if( email!=="" &&pass!=""&&conpass!=""){
localStorage.setItem("users",JSON.stringify([...users,newUser] ))
setUsers([...users,newUser])
setTimeout(()=> x("/shop")
,1000)
    } }
    
}
    const handlelog = () => {

  const exist = users.find(
    u =>
      u.email.trim().toLowerCase() === logemail.trim().toLowerCase() &&
      u.password.trim().toLowerCase() === logpass.trim().toLowerCase()
  )

  if(!exist){
    alert("incorrect email or password")
    return
  }

  localStorage.setItem("currentUser", JSON.stringify(exist))
   setTimeout(()=> x("/shop"),1000)
}

 

  return (
 
 <div className="row row-cols-1 row-cols-lg-2        gx-5   mx-auto pt-5  ww"    style={{width :"70%"  }} >
  <div className="col     mt-5 pt-5        ">
    <div className="card pe-lg-5 border-0  ">
       <div className="card-body  pe-lg-5 me-lg-3 ">
        <form className="row row-cols-1   position-relative  
       border border-1 border-black rounded-4  pe-5 ps-4 py-4 pe-3        my-5" onSubmit={( e)=>e.preventDefault()}  >
        <div className='  position-absolute    p-0   mx-auto fs-3 ' style={{top:"-20px",left:"10%",width:"81%",backgroundColor:"#fff "}} > Registration</div>
         <div className="col pe-3 mt-5">
    <label  for="inputEmail4" className="form-label">username</label>
    <input    value={username} onChange={(e)=>setUsername(e.target.value)} type="text " className="form-control p-3  " id="inputEmail4"/>
  </div>
  <div className="col pe-3 mt-3">
    <label for="inputEmail4" className="form-label">Email</label>
    <input  value={email} onChange={(e)=>setEmail(e.target.value)} type="email" placeholder='enter your email ' required className="form-control p-3" id="inputEmail4"/>
    <p className=' text-danger mt-2 '>{error1}</p>
  </div>
  <div className="col  pe-3     ">
    <label for="inputPassword4" className="form-label">Password</label>
    <input value={pass} onChange={(e)=>setPass(e.target.value)} required type="password"  placeholder='enter your  password ' className="form-control p-3" id="inputPassword4"/>
        <p className=' text-danger mt-2   '>{error2}</p>

  </div>
  <div className="col  pe-3   ">
    <label for="inputPassword4" className="form-label">Repeat-password</label>
    <input    value={conpass} onChange={(e)=>setConpass(e.target.value)}  required type="password"  placeholder='confirm  password ' className="form-control p-3" id="inputPassword4"/>
        <p className=' text-danger mt-2   '>{error3}</p>

  </div> 
  
   <div className="col  d-flex justify-content-center pe-3 mt-4 ">
    <button type="submit" className="btn  n5 position-relative  btn-9 px-4 fs-5  text-light   border-0 " onClick={handle}>Submit</button>
  </div>
</form>
      </div>
    </div>
  </div>
  <div className="col     mt-5 pt-5   h-50">
    <div className="card  ps-lg-5 ms-lg-5 border-0 ">
       <div className="card-body  ms-lg-3  ps-lg-5">
              <form className="row row-cols-1   position-relative  
       border border-1 border-black rounded-4   pe-5 ps-4 py-4 pe-3   my-5"   onSubmit={e=>e.preventDefault()} >
        <div className='  position-absolute   p-0   mx-auto fs-3 ' style={{top:"-20px",left:"10%",width:"81%",backgroundColor:"#fff "}} > Login</div>
       
  <div className="col pe-3 mt-5 mb-2">
    <label for="inputEmail4"    className="form-label">Email</label>
    <input type="email"  value={logemail} onChange={(e)=>setEmaillog(e.target.value)}     className="form-control p-3" id="inputEmail4" required/>
   </div>
  <div className="col  pe-3     ">
    <label for="inputPassword4"   className="form-label">Password</label>
    <input type="password"   value={ logpass} onChange={(e)=>setPasslog(e.target.value)}  required  placeholder='enter your  password ' className="form-control p-3" id="inputPassword4"/>
 
  </div>
   
  
   <div className="col  d-flex justify-content-center pe-3 mt-4 ">
    <button type="submit" className="btn  n5 position-relative  btn-9 px-4 fs-5  text-light   border-0 " onClick={handlelog}>Submit</button>
  </div>
</form>
      </div>
    </div>
  </div>
   
</div>
  )
}

export default  React.memo(Login)   