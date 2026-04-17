import React from 'react'
import { useNavigate } from 'react-router-dom'
 import { useState } from 'react'

const Check = ( {setisorder, setCart, setorder,cart}) => {
  const x= useNavigate()
  const[city,setCity]= useState("")
    const[fname,setfname]= useState("")
  const[lname,setlname]= useState("")
  const[address,setaddress]= useState("")
  const [email, setEmail] = useState("")
    const [phone, setphone] = useState("")
  
  const handle = () => {
  if (city !== "" && fname !== "" && lname !== "" && address !== "" && email !== "" && phone !== "") {
    
     const newOrder = {
      id: Math.random(),
      items: [...cart] 
    };

     setorder(prev => [...prev, newOrder]);

     setisorder(true);
    setCart([]);  

     x("/account");
  }
};
  return (
    <div className='  hj  mx-auto  pt-5 pb-2  ' style={{  width:"34%"}}>
      <h3 className='mt-5 pt-5 text-center'>Billing Details</h3>
      <form className="row g-3   my-3 p-5 rounded-2 shadow-sm  border border-1 border-secondary-subtle " onSubmit={(e)=>e.preventDefault()}>
         <div className="col-12 ">
    <label for="inputState" className="form-label">City  <span className=' text-danger'> *</span> </label>
    <select id="inputState" value={city}   onChange={(e)=>setCity(e.target.value)} className="form-select" required>
  <option value="" selected  >Select your city</option>
  <option value="Cairo">Cairo</option>
  <option value="Alexandria">Alexandria</option>
  <option value="Giza">Giza</option>
  <option value="Luxor">Luxor</option>
  <option value="Aswan">Aswan</option>
  <option value="Port Said">Port Said</option>
  <option value="Suez">Suez</option>
  <option value="Sharm El-Sheikh">Sharm El-Sheikh</option>
</select>
  </div>
  <div className="col-12 col-md-6 col-lg-6 ">
    <label for="inputFirst" className="form-label">First Name <span className=' text-danger'> *</span></label>
    <input type="text" className="form-control" id="inputFirst" required  value={fname}   onChange={(e)=>setfname(e.target.value)}/>
  </div>
  <div className="col-12 col-md-6 col-lg-6">
    <label for="inputLast" className="form-label">Last Name<span className=' text-danger'> *</span></label>
    <input type="text" className="form-control" id="inputLast" required  value={lname}   onChange={(e)=>setlname(e.target.value)}/>
  </div>
   <div className="col-12">
    <label for="inputCompany" className="form-label">Company Name</label>
    <input type="text" className="form-control" id="inputCompany" />
  </div>
   <div className="col-12">
    <label for="inputAddress" className="form-label">Address<span className=' text-danger'> *</span></label>
    <input type="text" className="form-control" id="inputAddress" required   value={address}   onChange={(e)=>setaddress(e.target.value)}/>
  </div>
  <div className="col-12">
     <input type="text" className="form-control"   placeholder="Apartment, studio, or floor (optinal)"/>
  </div>
  <div className="col-12 col-md-6 col-lg-6">
    <label for="inputEmail4" className="form-label">Email <span className=' text-danger'> *</span></label>
    <input type="email" className="form-control" id="inputEmail4"  required  value={email}   onChange={(e)=>setEmail(e.target.value)}/>
  </div>
  <div className="col-12 col-md-6 col-lg-6">
    <label for="inputPhone" className="form-label">Phone <span className=' text-danger'> *</span></label>
    <input type="text" className="form-control" id="inputPhone"  required placeholder="Phone Number"  value={phone}   onChange={(e)=>setphone(e.target.value)} />
  </div>
  
   <div className="col-12">
    <label for="exampleFormControlTextarea1" className="form-label">Order Notes</label>
  <textarea className="form-control" id="exampleFormControlTextarea1" rows="5" placeholder="Write your notes here...." ></textarea>
  </div>
  <div className="col-12">
    <button type="submit" className="btn btn-dark w-100 p-3 fs-5"onClick={ handle}  >Place Order</button>
  </div>
</form>
    </div>
  )
}

export default  React.memo(Check)