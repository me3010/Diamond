import React from 'react'
import { NavLink } from 'react-router-dom'
const Footer = () => {
  return (
    <div className=' bg-black p-3 d-flex  flex-column justify-content-center align-items-center     '> 
 <div className=' p-3   d-flex justify-content-between text-light' >
    <NavLink className=" d-inline-block fs-2 me-4 n">
        <i className="bi bi-facebook"></i>
       
</NavLink>
   <NavLink className=" d-inline-block fs-2 me-4 n"> <i className="bi bi-linkedin"></i>
</NavLink>
        <NavLink className=" d-inline-block fs-2 me-4 n">  <i className="bi bi-twitter"></i>
</NavLink>
    <NavLink className=" d-inline-block fs-2 me-4 n"> <i className="bi bi-instagram"></i>
</NavLink>
 
  </div>
  <small  className='nm pb-2'>copyright © 2026</small>

      </div>
  )
}

export default  React.memo(Footer)