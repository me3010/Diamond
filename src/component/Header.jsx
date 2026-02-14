import React, { useEffect } from 'react'
import { NavLink } from 'react-router-dom'
import { Outlet } from 'react-router-dom'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
  import Swal from 'sweetalert2';

  const Header = ({carlen,setCart, cart }) => {
   
      const x=useNavigate()
  const increase=(e)=>{
  const newcar= [...cart]
  newcar[e].qty+=1
  setCart( newcar)
}
const decrease=(e)=>{
  const newcar= [...cart]
  if(  newcar[e].qty>1)
  newcar[e].qty-=1
else {newcar.splice(e,1)}

  setCart( newcar)
}
const remove=(id)=>{
  const deleted=cart.filter((e)=>e.id!== id)
  setCart(deleted)
  
}
 
const removeall=( )=>{
   setCart([ ])
  
}
    const sumpric=cart.reduce((acc,cur)=>acc+cur.price*cur.qty,0)
 
  const [islog, setislog ]= useState(() => {
    return !!localStorage.getItem("users") 
  })
  const user= localStorage.getItem("users")
  const current=localStorage.getItem("currentUser")
 useEffect(() => {
  const checkUser = () => {
    const user = localStorage.getItem("users");
    const current = localStorage.getItem("currentUser");
    if (user || current) {
      setislog(true);
    } else {
      setislog(false);
    }
  };

  checkUser(); 

   window.addEventListener('storage', checkUser);
  return () => window.removeEventListener('storage', checkUser);
}, [ user,current]); 
  const handle=()=>{
     localStorage.removeItem("currentUser");
     setislog(false);
    
     x("/");

 
  }
   const handleGo=()=>{
     if(user)
    { x("/check");
      

     }  
    else
      x("/login")
     

 
  }
   
  
    return (
    <>
<nav className="navbar navbar-expand-md  bg-black navbar-dark   position-fixed  w-100 " style={{   zIndex:  10 }}>
  <div className="container-fluid     row  navwrap    align-items-center   justify-content-lg-between  justify-content-xl-between justify-content-md-between      ">
         <div   className='col-xl-4   d-flex    flex-wrap align-items-center   s   g col-lg-4 col-md-2 col-9'> 

    < NavLink className="navbar-brand d-inline-block   accordion  " to={"/"}  >
    <img src="https://i.pinimg.com/736x/eb/9a/dd/eb9add1f1d58c83de0d32be39b24de80.jpg" alt="" height={"100px"} width={"160px"} />
    </NavLink>
     <p   className="navbar-toggler w-auto    "  data-bs-toggle="collapse" data-bs-target="#navbarText" aria-controls="navbarText" aria-expanded="false" aria-label="Toggle navigation"> 

      <span className="navbar-toggler-icon   "></span>
    </p></div>
    <div className="collapse navbar-collapse  col-md-7 col-lg-4   col-xl-4    accordion   text-center" id="navbarText">
      <ul className="navbar-nav me-auto mb-2 mb-lg-0  fs-5   m-md-auto   ">
        <li className="nav-item">
          <NavLink className="nav-link  n
          " aria-current="page" to={"/"} >Home</NavLink>
        </li>
        <li className="nav-item">
          <NavLink className="nav-link n
          " aria-current="page" to={"/team"} >Team</NavLink>
        </li>
        <li className="nav-item">
          <NavLink className="nav-link n
          " aria-current="page" to={"/shop"} >Shop</NavLink>
        </li>
        {islog ? (
  <>
    <li className="nav-item">
      <NavLink className="nav-link n" to="/account">Account</NavLink>
    </li>
    <li className="nav-item">
      <span className="nav-link n  text-light" style={{cursor:'pointer'}} onClick={handle}>Logout</span>
    </li>
  </>
) : (
  <li className="nav-item">
    <NavLink className="nav-link n" to="/login">Login</NavLink>
  </li>
)}
      </ul>
      
    </div>
    <div className='  ms-auto col-3 col-lg-4 col-xl-4       d-flex justify-content-end'> 
      <NavLink className="     d-inline-block   w-auto   bg-black    position-relative   "  >
        <i className="bi bi-cart4 fs-1 d-inline-block  n1  " data-bs-toggle="modal" data-bs-target="#exampleModal1"> 
           </i>   <span className='  position-absolute   a fs-6 d-inline-block   text-center'>
              {carlen}</span>
 
  </NavLink>

 
 

 

 

  {/*  */}
</div>
 
 
 
  </div>


</nav> 
<div   className="modal fade"
  id="exampleModal1"
  tabIndex="-1"
  aria-labelledby="exampleModalLabel"
  aria-hidden="true"
   >
  <div className="modal-dialog modal-lg  ">
    <div className="modal-content     "  >
      <div className="modal-header">
        <h1 className="modal-title fs-4" id="exampleModalLabel">Shopping Cart</h1>
       </div>
       {cart.length===0?(
          <h3 className="modal-body"> 
Your Cart is Empty    
  </h3>  
       )
       :
      ( <div className=" modal-body p-3 " >
         <table className="  border border-2 border-black   table table-striped table-hover   table-lg align-middle ">
  <thead>
    <tr  className="table-dark  text-center  fs-5  ">
      <td scope="col "  className='p-2'   >Name</td>
      <td scope="col"  className='p-2'>Image</td>
      <td scope="col"  className='p-2'>Price</td>
      <td scope="col"  className='p-2'>Quantity</td>
            <td scope="col"  className='p-2'>Remove</td>

    </tr>
  </thead>
          
        
  <tbody>
     {cart.map((e,i)=>(< >
    <tr className='text-center fs-5'>
      <td scope="row" className='   text-capitalize' >{e.name}</td>
      <td> <img src={e.url} alt="" height={"130px"} width={"130px"} /> </td>
      <td>{e.price }JD</td>
      <td>  <div className="btn-group ">
                            <button className="btn btn-dark" onClick={() => decrease(i)}>-</button>
                            <button className="btn    fs-5">{e.qty}</button>
                            <button className="btn  btn-dark" onClick={() => increase(i)}>+</button>
                          </div>
                          </td>
                 <td>
  <i className="bi bi-trash-fill fs-3 text-danger" 
onClick={() => {
  
        {
          Swal.fire({
    title: "Are you sure?",
    text: "You will not be able to revert this!",
    icon: "warning",
    iconColor: "#d33",
    showCancelButton: true,
    confirmButtonColor: "#d33",
    cancelButtonColor: "black",
    confirmButtonText: "Yes, delete it!",
    target: 'body', 
    customClass: {
      container: 'my-swal-z-index' 
    }
  }).then((result) => {
    
    if (result.isConfirmed) {
      
      remove(e.id);  
Swal.fire({
    title: "Deleted!",
    text: "Your item has been deleted.",
    icon: "success",   
    confirmButtonColor: "#198754",  
    confirmButtonText: "OK"     ,
            iconColor: "#198754"  

  });    }
  });
        }
     }}     style={{ cursor:"pointer" }} 
   
    >  
  </i>
</td>
             
    </tr>
   
</> 
     )
      )}
  </tbody>
  
        <tfoot>
          <tr className='text-center fs-4 '> 
      <th colSpan={3}  >Total: { sumpric} JD</th>
                   <td colSpan={2}><button className="btn  d-block mx-auto  btn-danger      text-capitalize"      
                   onClick={ ()=>{Swal.fire({
      title: "Are you sure?",
    text: "You will not be able to revert this!",
    icon: "warning",
    showCancelButton: true,
        iconColor: "#d33",

    confirmButtonColor: "#d33",
    cancelButtonColor: "#000000",
    confirmButtonText: "Yes, delete it!",
    target: 'body', 
    customClass: {
      container: 'my-swal-z-index' 
    }
  }).then((result) => {
    if (result.isConfirmed) {
      removeall();
Swal.fire({
        title: "Cleared!",
        text: "Your cart is empty.",
        icon: "success",
        confirmButtonColor: "#198754",  
        confirmButtonText: "Done",
        iconColor: "#198754"  
      });    }
  });}}   > clear cart</button></td>
</tr>
  </tfoot>
</table>
</div>
      )

       }
     
     
      <div className="modal-footer">
                <button type="button" className="btn  btn-outline-dark      "  data-bs-dismiss="modal"  disabled={cart.length === 0} onClick={handleGo}
>Checkout</button>

        <button type="button" className="btn    btn-outline-dark  " data-bs-dismiss="modal">Close</button>
        
       </div>
    </div>
  </div>
  
</div>
  
            <Outlet />
      </>
 )
}

export default React.memo(Header)  


 